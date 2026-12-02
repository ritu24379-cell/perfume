import mongoose from 'mongoose';

let mongoMemoryServerInstance = null;

export const connectDB = async () => {
  const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/perfume_paradise';

  try {
    // Attempt standard connection first with 10s timeout for Atlas/cloud networks
    await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 10000,
    });
    console.log(`[MongoDB] Connected successfully to: ${mongoose.connection.host}/${mongoose.connection.name}`);
  } catch (err) {
    console.warn(`[MongoDB] Could not connect to external/local MongoDB: ${err.message}`);
    if (uri.startsWith('mongodb+srv://')) {
      console.warn('[MongoDB] Check your MongoDB Atlas Network Access (0.0.0.0/0) and credentials in MONGODB_URI.');
    }
    console.log('[MongoDB] Starting embedded MongoDB Memory Server for seamless local execution...');

    try {
      const { MongoMemoryServer } = await import('mongodb-memory-server');
      mongoMemoryServerInstance = await MongoMemoryServer.create();
      const memoryUri = mongoMemoryServerInstance.getUri();

      await mongoose.connect(memoryUri);
      console.log(`[MongoDB] Connected to embedded MongoMemoryServer at: ${memoryUri}`);
    } catch (memErr) {
      console.error(`[MongoDB] Failed to start embedded MongoDB: ${memErr.message}`);
      process.exit(1);
    }
  }

  mongoose.connection.on('error', (err) => {
    console.error(`[MongoDB] Runtime error: ${err.message}`);
  });

  mongoose.connection.on('disconnected', () => {
    console.warn('[MongoDB] Connection disconnected.');
  });
};

export const closeDB = async () => {
  await mongoose.connection.close();
  if (mongoMemoryServerInstance) {
    await mongoMemoryServerInstance.stop();
  }
};

