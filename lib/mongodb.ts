import { MongoClient, type Db, type Collection } from "mongodb";
import type { RegistrationDocument } from "@/lib/types";

const globalForMongo = globalThis as typeof globalThis & {
  _mntcMongoClientPromise?: Promise<MongoClient>;
  _mntcIndexesEnsured?: Promise<void>;
};

export function isMongoConfigured(): boolean {
  return Boolean(process.env.MONGODB_URI && process.env.MONGODB_URI.trim().length > 0);
}

function getDbName(): string {
  return process.env.MONGODB_DB_NAME?.trim() || "mntc_gd_workshop";
}

export async function getMongoClient(): Promise<MongoClient> {
  const uri = process.env.MONGODB_URI?.trim();
  if (!uri) {
    throw new Error(
      "MONGODB_URI is not configured. Add it to .env.local or Vercel Environment Variables."
    );
  }

  if (!globalForMongo._mntcMongoClientPromise) {
    const client = new MongoClient(uri, {
      maxPoolSize: 10,
      minPoolSize: 0,
      serverSelectionTimeoutMS: 8000,
      connectTimeoutMS: 8000,
    });
    globalForMongo._mntcMongoClientPromise = client.connect().catch((err) => {
      globalForMongo._mntcMongoClientPromise = undefined;
      throw err;
    });
  }

  return globalForMongo._mntcMongoClientPromise;
}

export async function getDb(): Promise<Db> {
  const client = await getMongoClient();
  return client.db(getDbName());
}

async function ensureRegistrationIndexes(
  col: Collection<RegistrationDocument>
): Promise<void> {
  await Promise.all([
    col.createIndex({ phone: 1 }, { unique: true, name: "uniq_phone" }),
    col.createIndex({ regCode: 1 }, { unique: true, name: "uniq_regCode" }),
    col.createIndex({ createdAt: -1 }, { name: "idx_createdAt_desc" }),
    col.createIndex(
      { year: 1, experience: 1, bringLaptop: 1 },
      { name: "idx_admin_filters" }
    ),
  ]);
}

export async function getRegistrationsCollection(): Promise<
  Collection<RegistrationDocument>
> {
  const db = await getDb();
  const col = db.collection<RegistrationDocument>("registrations");

  if (!globalForMongo._mntcIndexesEnsured) {
    globalForMongo._mntcIndexesEnsured = ensureRegistrationIndexes(col).catch(
      (err) => {
        globalForMongo._mntcIndexesEnsured = undefined;
        throw err;
      }
    );
  }
  await globalForMongo._mntcIndexesEnsured;

  return col;
}
