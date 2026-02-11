import { NextRequest, NextResponse } from 'next/server';
import { leadFormSchema } from '@/lib/validations';
import { resend, createLeadNotificationEmail } from '@/lib/resend';
import { generateId } from '@/lib/utils';
import fs from 'fs';
import path from 'path';

// Simple in-memory rate limiting (for production, use Redis)
const rateLimitMap = new Map<string, { count: number; resetTime: number }>();

function checkRateLimit(ip: string): boolean {
    const now = Date.now();
    const limit = rateLimitMap.get(ip);

    if (!limit || now > limit.resetTime) {
        rateLimitMap.set(ip, { count: 1, resetTime: now + 60 * 60 * 1000 }); // 1 hour
        return true;
    }

    if (limit.count >= 5) {
        return false; // Rate limit exceeded
    }

    limit.count++;
    return true;
}

export async function POST(request: NextRequest) {
    try {
        // Get IP address for rate limiting
        const ip = request.headers.get('x-forwarded-for') || request.headers.get('x-real-ip') || 'unknown';

        // Check rate limit
        if (!checkRateLimit(ip)) {
            return NextResponse.json(
                { error: 'Too many requests. Please try again later.' },
                { status: 429 }
            );
        }

        // Parse and validate request body
        const body = await request.json();
        const validationResult = leadFormSchema.safeParse(body);

        if (!validationResult.success) {
            return NextResponse.json(
                { error: 'Invalid form data', details: validationResult.error },
                { status: 400 }
            );
        }

        const leadData = validationResult.data;

        // Create lead object
        const lead = {
            id: generateId(),
            ...leadData,
            createdAt: new Date().toISOString(),
            ipAddress: ip,
        };

        // Save to JSON file (backup)
        try {
            const dataDir = path.join(process.cwd(), 'data');
            const dataFile = path.join(dataDir, 'leads.json');

            // Ensure data directory exists
            if (!fs.existsSync(dataDir)) {
                fs.mkdirSync(dataDir, { recursive: true });
            }

            // Read existing leads or create new array
            let leads: any[] = [];
            if (fs.existsSync(dataFile)) {
                const fileContent = fs.readFileSync(dataFile, 'utf-8');
                leads = JSON.parse(fileContent);
            }

            // Add new lead
            leads.push(lead);

            // Write back to file
            fs.writeFileSync(dataFile, JSON.stringify(leads, null, 2));
        } catch (fileError) {
            console.error('Error saving to file:', fileError);
            // Continue even if file save fails
        }

        // Send email notification (if Resend is configured)
        if (resend) {
            try {
                const emailData = createLeadNotificationEmail(leadData);
                await resend.emails.send(emailData);
            } catch (emailError) {
                console.error('Error sending email:', emailError);
                // Continue even if email fails
            }
        }

        return NextResponse.json(
            {
                success: true,
                message: "Thank you! We'll contact you within 24 hours.",
                leadId: lead.id
            },
            { status: 200 }
        );

    } catch (error) {
        console.error('Error processing lead submission:', error);
        return NextResponse.json(
            { error: 'Internal server error. Please try again.' },
            { status: 500 }
        );
    }
}
