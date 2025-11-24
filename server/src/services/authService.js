import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import prisma from '../config/database.js';
import { config } from '../config/index.js';
import crypto from 'node:crypto';
import {
  AppError,
  ConflictError,
  UnauthorizedError,
  ValidationError,
} from '../utils/appError.js';


export const authService = {
  async register(userData) {
    const { email, password, firstName, lastName, companyName } = userData;

    // Check if user already exists
    const existingUser = await prisma.user.findUnique({
      where: { email },
    });

    if (existingUser) {
      throw new ConflictError('User already exists');
    }

    // Create tenant first
    const tenant = await prisma.tenant.create({
      data: {
        name: companyName,
        subdomain: companyName.toLowerCase().replace(/\s+/g, '-'),
        plan: 'free',
      },
    });

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user
    const user = await prisma.user.create({
      data: {
        tenantId: tenant.id,
        email,
        password: hashedPassword,
        firstName,
        lastName,
        role: 'admin',
      },
    });

    // Generate JWT token
    const token = jwt.sign(
      {
        userId: user.id,
        tenantId: user.tenantId,
        email: user.email,
        role: user.role
      },
      config.jwt.secret,
      { expiresIn: config.jwt.expire }
    );

    return {
      user: {
        id: user.id,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
        role: user.role,
        tenantId: user.tenantId,
      },
      token,
    };
  },

  async login(email, password) {
    // Find user with tenant
    const user = await prisma.user.findUnique({
      where: { email },
      include: { tenant: true },
    });

    if (!user) {
      throw new UnauthorizedError('Invalid credentials');
    }

    // Check password
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      throw new UnauthorizedError('Invalid credentials');
    }

    // Generate JWT token
    const token = jwt.sign(
      {
        userId: user.id,
        tenantId: user.tenantId,
        email: user.email,
        role: user.role
      },
      config.jwt.secret,
      { expiresIn: config.jwt.expire }
    );

    return {
      user: {
        id: user.id,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
        role: user.role,
        tenantId: user.tenantId,
        tenant: user.tenant,
      },
      token,
    };
  },

  async getMe(userId) {
    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        email: true,
        firstName: true,
        lastName: true,
        role: true,
        tenantId: true,
        tenant: {
          select: {
            id: true,
            name: true,
            subdomain: true,
            plan: true,
          },
        },
      },
    });

    return user;
  },

  async requestPasswordReset(email) {
    const user = await prisma.user.findUnique({
      where: { email }
    });

    if (!user) {
      return { success: true, message: 'Password reset email sent successfully' };
    }

    await prisma.passwordResetToken.updateMany({
      where: { userId: user.id, usedAt: null },
      data: { usedAt: new Date() },
    });

    const token = crypto.randomBytes(32).toString('hex');
    const expiresAt = new Date(Date.now() + 1 * 60 * 60 * 1000);
    await prisma.passwordResetToken.create({
      data: {
        userId: user.id,
        token,
        expiresAt,
        usedAt: null,
      }
    });

    // await emailService.sendPasswordResetEmail(user.email, token);
    return { success: true, message: 'Password reset email sent successfully' };
  },

  async verifyResetPasswordToken(token) {

    if (!token) {
      throw new ValidationError("Token is required")
    }

    const tokenData = await prisma.passwordResetToken.findFirst({
      where: {
        token,
        usedAt: null
      }
    })

    if (!tokenData) {
      throw new ValidationError("Invalid token")
    }

    //check expiry
    if (tokenData.expiresAt < new Date()) {
      throw new ValidationError("Token has expired")
    }

    return { success: true, message: 'Token is valid' };
  },

  async resetPassword(token, password) {
    if (!token || !password) {
      throw new ValidationError("Missing mandatory fields")
    }

    if (password.length < 8) {
      throw new ValidationError("Password policy not matched")
    }

    const tokenData = await prisma.passwordResetToken.findFirst({
      where: {
        token,
        usedAt: null
      }
    });

    if (!tokenData) {
      throw new ValidationError("Token does not exist or expired")
    }

    if (tokenData.expiresAt < new Date()) {
      throw new ValidationError("Token does not exist or expired")
    }

    const passwordHash = await bcrypt.hash(password, 10);

    // Update the user's password and mark the token as used
    const user = await prisma.user.update({
      where: { id: tokenData.userId },
      data: { password: passwordHash }
    });

    await prisma.passwordResetToken.update({
      where: { id: tokenData.id },
      data: { usedAt: new Date() }
    });

    return { success: true, message: 'Password has been reset successfully' };
  },

  async updateProfile(firstName, lastName, userId) {
    //catch error if db query throws it and mask it with internal server error.
    try{
      await prisma.user.update({
        where: {
          id: userId
        },
        data: { firstName, lastName }
      })
    }catch(e){
      throw new AppError()
    }
    return { success: true, message: 'Profile updated successfully' };
  }
};
