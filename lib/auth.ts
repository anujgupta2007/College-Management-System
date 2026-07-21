import jwt from 'jsonwebtoken';
import { cookies } from 'next/headers'; 

const JWT_SECRET = process.env.JWT_SECRET || 'hardcoded_jwt_secret_for_development';

interface DecodedToken {
  id: string;
  role: string;
  iat: number;
  exp: number;
}

export const verifyAuth = async (req: Request) => {
  const cookieStore = await cookies();
  const token = cookieStore.get('token')?.value;
  if (!token) {
    return { success: false, error: 'Not authorized to access this route, no token' };
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET) as any;
    const userId = decoded.id || decoded.userId;
    return { 
      success: true, 
      decoded: {
        ...decoded,
        id: userId,
      } 
    };
  } catch (error) {
    return { success: false, error: 'Not authorized to access this route, token failed' };
  }
};
