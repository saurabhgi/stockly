import { authService } from '../services/authService.js';
import { logger } from '../utils/logger.js';

export const authController = {
  register: async (req, res, next) => {
    try {
      const { email, password, firstName, lastName, companyName } = req.body;
      
      const result = await authService.register({
        email,
        password,
        firstName,
        lastName,
        companyName,
      });

      logger.info(`New user registered: ${email}`);
      res.status(201).json({
        message: 'User registered successfully',
        ...result,
      });
    } catch (error) {
      logger.error('Registration error:', error);
      next(error);
    }
  },

  login: async (req, res, next) => {
    try {
      const { email, password } = req.body;
      
      const result = await authService.login(email, password);

      logger.info(`User logged in: ${email}`);
      res.json({
        message: 'Login successful',
        ...result,
      });
    } catch (error) {
      logger.error('Login error:', error);
      next(error);
    }
  },

  forgotPassword: async (req, res, next) => {
    try {
      const { email } = req.body;
      if(!email) {
        return res.status(400).json({ error: 'Email is required' });
      }
      logger.info(`Password reset requested for: ${email}`);
      const result = await authService.requestPasswordReset(email);
      res.json(result);
    } catch (error) {
      logger.error('Forgot password error:', error);
      next(error);
    }
  },

  resetPassword: async (req, res, next) => {
    try {
      const { token, password } = req.body;
      
      await authService.resetPassword(token, password)
      logger.info('Password reset completed');
      res.json({ success:true, message: 'Password reset successful' });
    } catch (error) {
      logger.error('Reset password error:', error);
      next(error);
    }
  },

  verifyResetPasswordToken: async (req, res, next) => {
    try {
      const {token} = req.query;
      const result = await authService.verifyResetPasswordToken(token);
      res.json(result);
    }catch(error){
      logger.error("Verify reset password token error:",error)
      next(error);
    }
  },

  getMe: async (req, res, next) => {
    try {
      const user = await authService.getMe(req.user.userId);
      res.json({ user });
    } catch (error) {
      logger.error('Get me error:', error);
      next(error);
    }
  },

  logout: async (req, res, next) => {
    try {
      // TODO: Implement token blacklisting if needed. No need for MVP.
      logger.info(`User logged out: ${req.user.email}`);
      res.json({ message: 'Logged out successfully' });
    } catch (error) {
      logger.error('Logout error:', error);
      next(error);
    }
  },

  updateProfile: async (req, res, next) => {
    try {
      const { firstName, lastName } = req.body;
      const updateProfileResult = await authService.updateProfile(firstName,lastName,req.user.userId)

      logger.info(`Profile updated for user: ${req.user.email}`);
      res.json(updateProfileResult);
    } catch (error) {
      logger.error('Update profile error:', error);
      next(error);
    }
  }
};

