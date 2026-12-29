import type { Db, Document } from 'mongodb';

// Inserts defaults the first time only; the flag stops deleted defaults from coming back.
export async function seedOnce(db: Db, flag: string, collection: string, docs: Document[]): Promise<void> {
  const { upsertedCount } = await db
    .collection<{ _id: string; seededAt: Date }>('seedFlags')
    .updateOne({ _id: flag }, { $setOnInsert: { seededAt: new Date() } }, { upsert: true });
  if (upsertedCount === 0) return;
  if ((await db.collection(collection).countDocuments({}, { limit: 1 })) > 0) return;
  await db.collection(collection).insertMany(docs.map((d) => ({ ...d })));
}
