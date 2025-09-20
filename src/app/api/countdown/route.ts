import { NextResponse } from 'next/server';

export async function GET() {
  try {
    // Set launch date to 10 days from now
    const launchDate = new Date();
    launchDate.setDate(launchDate.getDate() + 10);
    launchDate.setHours(12, 0, 0, 0); // Set to 12:00 PM

    const now = new Date().getTime();
    const distance = launchDate.getTime() - now;

    let timeLeft = {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0
    };

    if (distance > 0) {
      timeLeft = {
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((distance % (1000 * 60)) / 1000)
      };
    }

    const progress = Math.round(((10 - timeLeft.days) / 10) * 100);

    return NextResponse.json({
      timeLeft,
      launchDate: launchDate.toISOString(),
      progress,
      isLaunched: distance <= 0,
      message: distance <= 0 ? 'We have launched!' : 'Countdown active'
    });

  } catch (error) {
    console.error('❌ Countdown API error:', error);
    
    return NextResponse.json(
      { error: 'Failed to get countdown data' },
      { status: 500 }
    );
  }
}
