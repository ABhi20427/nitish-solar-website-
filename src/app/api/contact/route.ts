import { NextRequest, NextResponse } from 'next/server';
import { sendLeadEmail, sendCustomerThankYouEmail } from '@/lib/mailer';
import { COMPANY_INFO } from '@/config/site';

const FAILURE_MESSAGE = `We couldn't send your enquiry. Please call us on ${COMPANY_INFO.phone}.`;

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    // 1. Lightweight Spam Protection: Honeypot check
    if (body.website_hp && body.website_hp.trim() !== '') {
      return NextResponse.json({
        success: true,
        message: 'Thank you. Your enquiry has been sent successfully.',
      });
    }

    // 2. Input Extraction
    const name = body.name || body.fullName || '';
    const email = (body.email || '').trim();
    const phone = body.phone || '';
    const company = body.company || body.companyName || '';
    const propertyType = body.propertyType || body.customerType || body.service || 'Residential';
    const capacity = body.requiredCapacity || body.proposedCapacityKw || '';
    const monthlyBill = body.monthlyBill || body.monthlyBillAmount || '';
    const location = body.location || body.city || body.address || '';
    const message = body.message || body.notes || '';
    const source = body.source || 'Website Contact Form';

    // 3. Strict Input & Email Validation
    if (!name || name.trim() === '') {
      return NextResponse.json(
        { success: false, error: 'Full name is required.' },
        { status: 400 }
      );
    }

    if (!phone || phone.trim() === '') {
      return NextResponse.json(
        { success: false, error: 'Phone number is required.' },
        { status: 400 }
      );
    }

    // Email is optional, but must be well formed when given.
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { success: false, error: 'Please enter a valid email address, or leave it blank.' },
        { status: 400 }
      );
    }

    const emailData = {
      name,
      email,
      phone,
      company,
      propertyType,
      requiredCapacity: capacity,
      monthlyBill,
      location,
      message,
      source,
    };

    console.log(`[API CONTACT] Processing enquiry for: ${email || phone}`);

    // 4. Notify the business first. This is the only record of the enquiry, so it must succeed.
    try {
      await sendLeadEmail(emailData);
    } catch (adminErr: any) {
      console.error('[API CONTACT] Could not deliver enquiry:', adminErr?.message || adminErr);
      return NextResponse.json(
        { success: false, error: FAILURE_MESSAGE },
        { status: 500 }
      );
    }

    // 5. Thank-you email to the customer, if they gave an address. A failure here does not lose the enquiry.
    let confirmationSent = false;
    if (email) {
      try {
        await sendCustomerThankYouEmail(emailData);
        confirmationSent = true;
      } catch (customerErr: any) {
        console.warn('[API CONTACT] Thank-you email failed:', customerErr?.message || customerErr);
      }
    }

    return NextResponse.json({
      success: true,
      confirmationSent,
      message: confirmationSent
        ? `Thank you! Your enquiry has been received and a confirmation has been sent to your email (${email}).`
        : 'Thank you! Your enquiry has been received. Our team will call you shortly.',
    });

  } catch (err: any) {
    console.error('[API CONTACT ERROR]', err?.message || err);
    return NextResponse.json(
      { success: false, error: FAILURE_MESSAGE },
      { status: 500 }
    );
  }
}
