import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI;
const MONGODB_DB = process.env.MONGODB_DB || "online_compiler";

const isProd = process.env.NODE_ENV === "production";

type MongooseCache = {
  conn: typeof mongoose | null;
  promise: Promise<typeof mongoose> | null;
  logged: boolean;
};

declare global {
  var mongooseCache: MongooseCache | undefined;
}

const cached = global.mongooseCache ?? { conn: null, promise: null, logged: false };
global.mongooseCache = cached;

const getMongoUri = () => {
  if (!MONGODB_URI) {
    throw new Error("Missing MONGODB_URI environment variable");
  }

  if (MONGODB_URI.includes("username:password@cluster.mongodb.net")) {
    throw new Error(
      "MONGODB_URI is still placeholder. Put real Atlas URI from Connect > Drivers (it should contain your real cluster hostname)."
    );
  }

  return MONGODB_URI;
};

const getSafeHostLabel = (uri: string) => {
  try {
    const cleaned = uri.replace("mongodb+srv://", "").replace("mongodb://", "");
    const atIndex = cleaned.indexOf("@");
    const hostPart = atIndex >= 0 ? cleaned.slice(atIndex + 1) : cleaned;
    return hostPart.split("/")[0] || "unknown-host";
  } catch {
    return "unknown-host";
  }
};

export async function connectToDatabase() {
  if (cached.conn) {
    return cached.conn;
  }

  const uri = getMongoUri();

  if (!cached.promise) {
    const host = getSafeHostLabel(uri);
    console.log(`[db] Connecting to MongoDB host=${host} db=${MONGODB_DB}`);

    cached.promise = mongoose.connect(uri, {
      dbName: MONGODB_DB,
      serverSelectionTimeoutMS: 10000
    });
  }

  try {
    cached.conn = await cached.promise;

    if (!cached.logged) {
      const conn = cached.conn.connection;
      console.log(`[db] MongoDB connected: db=${conn.name} host=${conn.host}`);
      cached.logged = true;
    }

    return cached.conn;
  } catch (error) {
    cached.promise = null;

    const message = error instanceof Error ? error.message : "Unknown MongoDB connection error";
    if (!isProd) {
      console.error(`[db] MongoDB connection failed: ${message}`);
    }
    throw error;
  }
}
