import { NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import User from '@/models/User';
import { verifyAuth } from '../../../../lib/auth';

export async function GET(req: Request) {
  try {
    const authResult = await verifyAuth(req);

    if (!authResult.success || !('decoded' in authResult) || !authResult.decoded) {
      return NextResponse.json(
        { success: false, message: 'error' in authResult ? authResult.error : 'Unauthorized' },
        { status: 401 }
      );
    }

    await connectDB();
    
    // We get id from the verified JWT payload
    const userId = authResult.decoded.id;
    const user = await User.findById(userId).select('-password');
    console.log(userId +" "+ user);
    if (!user) {
      return NextResponse.json(
        { success: false, message: 'User not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        department: user.role === 'teacher' ? user.department : (user.role === 'student' ? user.branch : undefined),
      },
    }, { status: 200 });

  } catch (error: any) {
    console.error('Verify Auth Error:', error);
    return NextResponse.json(
      { success: false, message: error.message || 'Server Error' },
      { status: 500 }
    );
  }
}
