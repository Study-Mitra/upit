import { getDb } from '@/lib/mongodb';
import { ObjectId } from 'mongodb';

export type Testimonial = {
  id: string;
  name: string;
  photo: string;
  text: string;
  rating: number;
  order: number;
  active: boolean;
};

export type TestimonialInput = Omit<Testimonial, 'id'>;

const COLLECTION = 'testimonials';

function toObjectId(id: string): ObjectId | null {
  return ObjectId.isValid(id) ? new ObjectId(id) : null;
}

function shape(doc: Record<string, unknown>): Testimonial {
  return {
    id: String(doc._id),
    name: String(doc.name ?? ''),
    photo: String(doc.photo ?? ''),
    text: String(doc.text ?? ''),
    rating: Number(doc.rating ?? 5),
    order: Number(doc.order ?? 0),
    active: doc.active !== false,
  };
}

export async function getTestimonials(): Promise<Testimonial[]> {
  const db = await getDb();
  const docs = await db.collection(COLLECTION).find({}).sort({ order: 1, name: 1 }).toArray();
  return docs.map((d) => shape(d as Record<string, unknown>));
}

export async function getActiveTestimonials(): Promise<Testimonial[]> {
  const db = await getDb();
  const docs = await db
    .collection(COLLECTION)
    .find({ active: { $ne: false } })
    .sort({ order: 1, name: 1 })
    .toArray();
  return docs.map((d) => shape(d as Record<string, unknown>));
}

export async function getTestimonial(id: string): Promise<Testimonial | null> {
  const _id = toObjectId(id);
  if (!_id) return null;
  const db = await getDb();
  const doc = await db.collection(COLLECTION).findOne({ _id });
  return doc ? shape(doc as Record<string, unknown>) : null;
}

export async function createTestimonial(input: TestimonialInput): Promise<string> {
  const db = await getDb();
  const { insertedId } = await db.collection(COLLECTION).insertOne({ ...input });
  return String(insertedId);
}

export async function updateTestimonial(id: string, patch: TestimonialInput): Promise<void> {
  const _id = toObjectId(id);
  if (!_id) return;
  const db = await getDb();
  await db.collection(COLLECTION).updateOne({ _id }, { $set: patch });
}

export async function deleteTestimonial(id: string): Promise<void> {
  const _id = toObjectId(id);
  if (!_id) return;
  const db = await getDb();
  await db.collection(COLLECTION).deleteOne({ _id });
}
