import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import EmailSignup from '@/models/EmailSignup';

export async function POST(request: NextRequest) {
  try {
    const db = await connectDB();
    
    if (!db) {
      return NextResponse.json(
        { error: 'Database connection unavailable' },
        { status: 503 }
      );
    }

    const body = await request.json();
    const { email, name, phone, source = 'coming-soon' } = body;

    // Validate email
    if (!email || !email.includes('@')) {
      return NextResponse.json(
        { error: 'Valid email is required' },
        { status: 400 }
      );
    }

    // Check if email already exists
    const existingSignup = await EmailSignup.findOne({ 
      email: email.toLowerCase().trim(),
      source 
    });

    if (existingSignup) {
      return NextResponse.json(
        { 
          message: 'Email already registered! You\'ll be notified when we launch.',
          alreadyExists: true 
        },
        { status: 200 }
      );
    }

    // Get client metadata
    const ipAddress = request.headers.get('x-forwarded-for') || 
                     request.headers.get('x-real-ip') || 
                     'unknown';
    const userAgent = request.headers.get('user-agent') || 'unknown';
    const referrer = request.headers.get('referer') || 'direct';

    // Create new signup
    const newSignup = new EmailSignup({
      email: email.toLowerCase().trim(),
      name: name?.trim(),
      phone: phone?.trim(),
      source,
      metadata: {
        ipAddress,
        userAgent,
        referrer
      }
    });

    await newSignup.save();

    console.log(`✅ New email signup: ${email} from ${source}`);

    return NextResponse.json(
      { 
        message: 'Successfully subscribed! You\'ll be the first to know when we launch.',
        success: true 
      },
      { status: 201 }
    );

  } catch (error) {
    console.error('❌ Email signup error:', error);
    
    return NextResponse.json(
      { error: 'Failed to process signup. Please try again.' },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    const db = await connectDB();
    
    if (!db) {
      return NextResponse.json(
        { error: 'Database connection unavailable' },
        { status: 503 }
      );
    }

    const signups = await EmailSignup.find({ isActive: true })
      .select('email name source subscribedAt')
      .sort({ subscribedAt: -1 })
      .limit(100);

    const totalCount = await EmailSignup.countDocuments({ isActive: true });

    return NextResponse.json({
      signups,
      totalCount,
      message: 'Signups retrieved successfully'
    });

  } catch (error) {
    console.error('❌ Error fetching signups:', error);
    
    return NextResponse.json(
      { error: 'Failed to fetch signups' },
      { status: 500 }
    );
  }
}
