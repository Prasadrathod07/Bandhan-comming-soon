import mongoose from 'mongoose';

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb+srv://psychouser:Psycho%401234@psychometriccluster.jryoayj.mongodb.net/waiting_user?retryWrites=true&w=majority&appName=PsychometricCluster';

if (!MONGODB_URI) {
  console.warn('MONGODB_URI not found, using default connection');
}

/**
 * Global is used here to maintain a cached connection across hot reloads
 * in development. This prevents connections growing exponentially
 * during API Route usage.
 */
let cached = (global as any).mongoose;

if (!cached) {
  cached = (global as any).mongoose = { conn: null, promise: null };
}

async function connectDB() {
  // Return early if we're in a build environment
  if (process.env.NODE_ENV === 'production' && !process.env.MONGODB_URI) {
    console.warn('MongoDB connection skipped in production without MONGODB_URI');
    return null;
  }

  if (cached.conn) {
    return cached.conn;
  }

  if (!cached.promise) {
    const opts = {
      bufferCommands: false,
      serverSelectionTimeoutMS: 10000, // 10 seconds
    };

    cached.promise = mongoose.connect(MONGODB_URI, opts).then((mongoose) => {
      console.log('✅ MongoDB Connected Successfully');
      if (mongoose.connection.db) {
        console.log(`✅ Database: ${mongoose.connection.db.databaseName}`);
      }
      return mongoose;
    }).catch((error) => {
      console.error('❌ MongoDB Connection Error:', error);
      // Don't throw error, just return null
      return null;
    });
  }

  try {
    cached.conn = await cached.promise;
  } catch (e) {
    cached.promise = null;
    console.error('❌ MongoDB Connection Error:', e);
    // Return null instead of throwing
    return null;
  }

  return cached.conn;
}

export default connectDB;
