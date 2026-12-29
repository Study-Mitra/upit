import { getDb } from '@/lib/mongodb';
import { ObjectId, type Db } from 'mongodb';
import { seedOnce } from '@/lib/models/seed-once';

export type Faq = {
  id: string;
  question: string;
  answer: string;
  order: number;
  active: boolean;
};

export type FaqInput = Omit<Faq, 'id'>;

const COLLECTION = 'faqs';
const SEED_FLAG = 'faqs';

// The questions that were hardcoded in HomeContent.tsx.
const DEFAULT_FAQS: FaqInput[] = [
  ['What is the fee structure?', 'Fees vary depending on the program, campus, and category of admission. Students should check the latest fee details for their specific course.'],
  ['How can I apply for admission to UPIT?', "Applications are generally submitted online through the university's official admission portal."],
  ['What courses are offered at UPIT?', 'UPIT offers undergraduate, postgraduate, and doctoral programs in engineering, management, medicine, science, law, humanities, and other disciplines.'],
].map(([question, answer], i) => ({ question, answer, order: i + 1, active: true }));

function seedDefaultsOnce(db: Db): Promise<void> {
  return seedOnce(db, SEED_FLAG, COLLECTION, DEFAULT_FAQS);
}

function toObjectId(id: string): ObjectId | null {
  return ObjectId.isValid(id) ? new ObjectId(id) : null;
}

function shape(doc: Record<string, unknown>): Faq {
  return {
    id: String(doc._id),
    question: String(doc.question ?? ''),
    answer: String(doc.answer ?? ''),
    order: Number(doc.order ?? 0),
    active: doc.active !== false,
  };
}

export async function getFaqs(): Promise<Faq[]> {
  const db = await getDb();
  await seedDefaultsOnce(db);
  const docs = await db.collection(COLLECTION).find({}).sort({ order: 1, question: 1 }).toArray();
  return docs.map((d) => shape(d as Record<string, unknown>));
}

export async function getActiveFaqs(): Promise<Faq[]> {
  const db = await getDb();
  await seedDefaultsOnce(db);
  const docs = await db
    .collection(COLLECTION)
    .find({ active: { $ne: false } })
    .sort({ order: 1, question: 1 })
    .toArray();
  return docs.map((d) => shape(d as Record<string, unknown>));
}

export async function getFaq(id: string): Promise<Faq | null> {
  const _id = toObjectId(id);
  if (!_id) return null;
  const db = await getDb();
  const doc = await db.collection(COLLECTION).findOne({ _id });
  return doc ? shape(doc as Record<string, unknown>) : null;
}

export async function createFaq(input: FaqInput): Promise<string> {
  const db = await getDb();
  const { insertedId } = await db.collection(COLLECTION).insertOne({ ...input });
  return String(insertedId);
}

export async function updateFaq(id: string, patch: FaqInput): Promise<void> {
  const _id = toObjectId(id);
  if (!_id) return;
  const db = await getDb();
  await db.collection(COLLECTION).updateOne({ _id }, { $set: patch });
}

export async function deleteFaq(id: string): Promise<void> {
  const _id = toObjectId(id);
  if (!_id) return;
  const db = await getDb();
  await db.collection(COLLECTION).deleteOne({ _id });
}
