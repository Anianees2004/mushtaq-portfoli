import mongoose from 'mongoose';

const MONGODB_URI = process.env.MONGODB_URI!;

if (!MONGODB_URI) {
  throw new Error('Please define the MONGODB_URI environment variable inside .env.local');
}

interface MongooseCache {
  conn: typeof mongoose | null;
  promise: Promise<typeof mongoose> | null;
  isConnecting: boolean;
}

declare global {
  var mongoose: MongooseCache | undefined;
}

let cached: MongooseCache = global.mongoose || { conn: null, promise: null, isConnecting: false };

if (!global.mongoose) {
  global.mongoose = cached;
}

// Connection event handlers for monitoring
mongoose.connection.on('connected', () => {
  console.log('✅ MongoDB connected successfully');
});

mongoose.connection.on('error', (err) => {
  console.error('❌ MongoDB connection error:', err);
});

mongoose.connection.on('disconnected', () => {
  console.log('⚠️ MongoDB disconnected. Will attempt to reconnect...');
  cached.conn = null;
  cached.promise = null;
  cached.isConnecting = false;
});

// Auto-reconnect on disconnect
mongoose.connection.on('disconnected', async () => {
  if (!cached.isConnecting) {
    console.log('🔄 Attempting to reconnect to MongoDB...');
    try {
      await connectDB();
    } catch (error) {
      console.error('Failed to reconnect:', error);
    }
  }
});

async function connectDB(retries = 3): Promise<typeof mongoose> {
  // Check if already connected and connection is still valid
  const readyState = mongoose.connection.readyState;
  if (cached.conn && readyState === 1) {
    // Verify the connection is actually working
    try {
      if (mongoose.connection.db) {
        await mongoose.connection.db.admin().ping();
        return cached.conn;
      }
    } catch {
      // Connection is stale, reset it
      console.log('Connection stale, resetting...');
      cached.conn = null;
      cached.promise = null;
      cached.isConnecting = false;
    }
  }

  // If there's a pending connection, wait for it
  if (cached.promise && cached.isConnecting) {
    try {
      return await cached.promise;
    } catch (e) {
      // If pending connection failed, reset and try again
      cached.promise = null;
      cached.isConnecting = false;
      if (retries > 0) {
        return connectDB(retries - 1);
      }
      throw e;
    }
  }

  // Create new connection with better timeout settings
  cached.isConnecting = true;
  const opts = {
    bufferCommands: true, // Allow commands to be buffered during connection
    serverSelectionTimeoutMS: 30000, // 30 seconds for server selection
    socketTimeoutMS: 45000, // 45 seconds for socket operations
    connectTimeoutMS: 30000, // 30 seconds for initial connection
    maxPoolSize: 10, // Allow more connections in pool
    minPoolSize: 1, // Maintain at least 1 connection
    retryWrites: true, // Enable retry writes
    retryReads: true, // Enable retry reads
    heartbeatFrequencyMS: 10000, // Check connection health every 10 seconds
  };

  cached.promise = mongoose.connect(MONGODB_URI, opts)
    .then((mongoose) => {
      cached.conn = mongoose;
      cached.isConnecting = false;
      console.log('✅ MongoDB connection established');
      return mongoose;
    })
    .catch((error) => {
      cached.promise = null;
      cached.isConnecting = false;
      console.error('❌ MongoDB connection failed:', error.message);
      
      // Retry with exponential backoff
      if (retries > 0) {
        const delay = Math.pow(2, 3 - retries) * 1000; // 1s, 2s, 4s
        console.log(`🔄 Retrying connection in ${delay}ms... (${retries} retries left)`);
        return new Promise((resolve, reject) => {
          setTimeout(() => {
            connectDB(retries - 1).then(resolve).catch(reject);
          }, delay);
        });
      }
      
      throw error;
    });

  try {
    return await cached.promise;
  } catch (e) {
    cached.promise = null;
    cached.isConnecting = false;
    throw e;
  }
}

// Auto-connect on module load (only in server environment)
// This helps establish connection early, but won't block if it fails
if (typeof window === 'undefined' && !cached.isConnecting && !cached.promise && !cached.conn) {
  // Attempt initial connection in background (non-blocking)
  Promise.resolve().then(() => {
    connectDB().catch((error) => {
      // Silently fail on initial connection - will retry on first API call
      console.log('Initial MongoDB connection attempt:', error.message);
    });
  });
}

export default connectDB;

