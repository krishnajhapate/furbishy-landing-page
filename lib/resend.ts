import { Resend } from 'resend';

// Initialize Resend client
export const resend = process.env.RESEND_API_KEY
    ? new Resend(process.env.RESEND_API_KEY)
    : null;

/**
 * Email template for lead notifications
 */
export function createLeadNotificationEmail(lead: {
    name: string;
    phone: string;
    email: string;
    city: string;
    budgetRange: string;
    projectType: string;
    message?: string;
}) {
    return {
        from: 'Furbishy Landing Page <onboarding@resend.dev>',
        to: process.env.LEAD_NOTIFICATION_EMAIL || 'leads@furbishy.com',
        subject: `New Lead: ${lead.name} - ${lead.budgetRange}`,
        html: `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: #390000; color: white; padding: 20px; text-align: center; }
            .content { background: #f9f9f9; padding: 30px; margin-top: 20px; }
            .field { margin-bottom: 15px; }
            .label { font-weight: bold; color: #390000; }
            .value { color: #3D3D3D; }
            .footer { text-align: center; margin-top: 30px; color: #666; font-size: 12px; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>New Consultation Request</h1>
            </div>
            <div class="content">
              <div class="field">
                <span class="label">Name:</span>
                <span class="value">${lead.name}</span>
              </div>
              <div class="field">
                <span class="label">Phone:</span>
                <span class="value">+91 ${lead.phone}</span>
              </div>
              <div class="field">
                <span class="label">Email:</span>
                <span class="value">${lead.email}</span>
              </div>
              <div class="field">
                <span class="label">City:</span>
                <span class="value">${lead.city}</span>
              </div>
              <div class="field">
                <span class="label">Budget Range:</span>
                <span class="value">₹${lead.budgetRange}</span>
              </div>
              <div class="field">
                <span class="label">Project Type:</span>
                <span class="value">${lead.projectType}</span>
              </div>
              ${lead.message ? `
                <div class="field">
                  <span class="label">Message:</span>
                  <p class="value">${lead.message}</p>
                </div>
              ` : ''}
            </div>
            <div class="footer">
              <p>This lead was generated from the Furbishy Landing Page</p>
              <p>Respond within 24 hours for best results</p>
            </div>
          </div>
        </body>
      </html>
    `,
    };
}
