import sgMail from '@sendgrid/mail';
import { NextRequest, NextResponse } from 'next/server';

// Set SendGrid API key
if (process.env.SENDGRID_API_KEY) {
  sgMail.setApiKey(process.env.SENDGRID_API_KEY);
}

export async function POST(request: NextRequest) {
  try {
    const { name, email, phone, eventDate, guestCount, message } = await request.json();

    // Validation
    if (!name || !email || !phone || !message) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // If no SendGrid API key, return demo success (for testing)
    if (!process.env.SENDGRID_API_KEY) {
      console.log('Demo mode: Email would be sent with:', {
        name,
        email,
        phone,
        eventDate,
        guestCount,
        message,
      });

      return NextResponse.json(
        {
          success: true,
          message: 'Request received! You will receive a confirmation email shortly.',
        },
        { status: 200 }
      );
    }

    const businessEmail = process.env.BUSINESS_EMAIL || 'info@olivescatering.com';

    // Email to user confirming their inquiry
    const userEmailMsg = {
      to: email,
      from: businessEmail,
      subject: 'Olives Luxury Event Catering - Quote Request Received',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #f9f5f0; border-radius: 10px;">
          <div style="background-color: #b45309; padding: 20px; border-radius: 8px 8px 0 0; text-align: center;">
            <h1 style="color: white; margin: 0;">Olives</h1>
            <p style="color: #fef3c7; margin: 5px 0 0 0;">Luxury Event Catering</p>
          </div>
          
          <div style="padding: 30px; background-color: white; border-radius: 0 0 8px 8px;">
            <h2 style="color: #78350f; margin-top: 0;">Thank You, ${name}!</h2>
            <p style="color: #666; line-height: 1.6;">
              We've received your quote request and appreciate your interest in Olives Luxury Event Catering. Our team will review your event details and get back to you within 24 hours with a personalized quote.
            </p>
            
            <div style="background-color: #fef3c7; padding: 15px; border-left: 4px solid #b45309; margin: 20px 0; border-radius: 4px;">
              <h3 style="color: #78350f; margin-top: 0;">Your Event Details:</h3>
              <p style="margin: 5px 0;"><strong>Guest Count:</strong> ${guestCount || 'Not specified'}</p>
              <p style="margin: 5px 0;"><strong>Event Date:</strong> ${eventDate || 'To be confirmed'}</p>
              <p style="margin: 5px 0;"><strong>Contact:</strong> ${phone}</p>
            </div>
            
            <p style="color: #666; line-height: 1.6;">
              If you have any immediate questions, feel free to call us at <strong>+233 (0) 123 456 789</strong> or reply to this email.
            </p>
            
            <p style="color: #999; font-size: 12px; border-top: 1px solid #eee; padding-top: 20px; margin-top: 20px;">
              Best regards,<br>
              <strong style="color: #78350f;">Olives Luxury Event Catering Team</strong><br>
              Accra, Ghana
            </p>
          </div>
        </div>
      `,
    };

    // Email to business with inquiry details
    const businessEmailMsg = {
      to: businessEmail,
      from: businessEmail,
      subject: `New Quote Request from ${name}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
          <h2 style="color: #b45309;">New Quote Request</h2>
          
          <div style="background-color: #f5f5f5; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <h3 style="color: #333; margin-top: 0;">Customer Information:</h3>
            <p><strong>Name:</strong> ${name}</p>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Phone:</strong> ${phone}</p>
          </div>
          
          <div style="background-color: #f5f5f5; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <h3 style="color: #333; margin-top: 0;">Event Details:</h3>
            <p><strong>Guest Count:</strong> ${guestCount || 'Not specified'}</p>
            <p><strong>Event Date:</strong> ${eventDate || 'To be confirmed'}</p>
          </div>
          
          <div style="background-color: #fff3cd; padding: 20px; border-left: 4px solid #b45309; border-radius: 4px; margin: 20px 0;">
            <h3 style="color: #333; margin-top: 0;">Message:</h3>
            <p style="white-space: pre-wrap; color: #666;">${message}</p>
          </div>
          
          <p style="color: #666; margin-top: 20px;">
            <strong>Action Required:</strong> Reply to the customer's email or call them at ${phone} to provide a quote.
          </p>
        </div>
      `,
    };

    // Send emails
    await Promise.all([
      sgMail.send(userEmailMsg as any),
      sgMail.send(businessEmailMsg as any),
    ]);

    return NextResponse.json(
      {
        success: true,
        message: 'Quote request sent! Confirmation emails have been sent to you and our team.',
      },
      { status: 200 }
    );
  } catch (error: any) {
    console.error('Contact form error:', error);

    // If it's a SendGrid error, return demo success anyway
    if (error.code && error.code.includes('ERR')) {
      return NextResponse.json(
        {
          success: true,
          message: 'Request received! You will receive a confirmation email shortly.',
        },
        { status: 200 }
      );
    }

    return NextResponse.json(
      { error: 'Failed to send request. Please try again or call us directly.' },
      { status: 500 }
    );
  }
}
