import mongoose, { Document, Schema } from 'mongoose';

export interface IEmailSignup extends Document {
  email: string;
  name?: string;
  phone?: string;
  source: string; // 'coming-soon', 'newsletter', etc.
  subscribedAt: Date;
  isActive: boolean;
  metadata?: {
    ipAddress?: string;
    userAgent?: string;
    referrer?: string;
  };
}

const EmailSignupSchema = new Schema<IEmailSignup>({
  email: {
    type: String,
    required: true,
    lowercase: true,
    trim: true,
    match: [/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/, 'Please enter a valid email']
  },
  name: {
    type: String,
    trim: true,
    maxlength: 100
  },
  phone: {
    type: String,
    trim: true,
    maxlength: 20
  },
  source: {
    type: String,
    required: true,
    default: 'coming-soon',
    enum: ['coming-soon', 'newsletter', 'beta-signup', 'contact-form']
  },
  subscribedAt: {
    type: Date,
    default: Date.now
  },
  isActive: {
    type: Boolean,
    default: true
  },
  metadata: {
    ipAddress: String,
    userAgent: String,
    referrer: String
  }
}, {
  timestamps: true,
  collection: 'email_signups'
});

// Indexes for better performance
EmailSignupSchema.index({ email: 1 });
EmailSignupSchema.index({ source: 1 });
EmailSignupSchema.index({ subscribedAt: -1 });
EmailSignupSchema.index({ isActive: 1 });

// Prevent duplicate emails
EmailSignupSchema.index({ email: 1, source: 1 }, { unique: true });

const EmailSignup = mongoose.models.EmailSignup || mongoose.model<IEmailSignup>('EmailSignup', EmailSignupSchema);

export default EmailSignup;
