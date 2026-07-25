import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { fullName, workEmail, companyName, phoneNumber, teamSize, programInterest, message } = body;

    // Validation
    if (!fullName || !workEmail || !companyName || !phoneNumber) {
      return NextResponse.json(
        { success: false, error: 'Please provide all required fields (Full Name, Work Email, Company, Phone Number).' },
        { status: 400 }
      );
    }

    // Email format check
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(workEmail)) {
      return NextResponse.json(
        { success: false, error: 'Please enter a valid work email address.' },
        { status: 400 }
      );
    }

    // Mock DB / CRM storage (Log to server output)
    console.log('[ENTERPRISE LEAD RECEIVED]:', {
      timestamp: new Date().toISOString(),
      fullName,
      workEmail,
      companyName,
      phoneNumber,
      teamSize,
      programInterest,
      message: message || 'N/A',
    });

    return NextResponse.json({
      success: true,
      message: 'Lead captured successfully.',
      leadId: `LEAD-${Math.floor(100000 + Math.random() * 900000)}`,
    });

  } catch (error) {
    console.error('Error handling lead capture:', error);
    return NextResponse.json(
      { success: false, error: 'Internal server error while processing lead.' },
      { status: 500 }
    );
  }
}
