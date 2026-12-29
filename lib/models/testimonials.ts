import { getDb } from '@/lib/mongodb';
import { ObjectId, type Db } from 'mongodb';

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
const SEED_FLAG = 'testimonials';
const DEFAULT_PHOTO = '/new-assets/img/testimonials/Ramya Sharma_testimonials.jpg';

// The cards that were hardcoded in HomeContent.tsx; the last is theme placeholder text, so hidden.
const DEFAULT_TESTIMONIALS: TestimonialInput[] = (
  [
    ['Ramya Sharma', 5, 'The course was extremely well structured and helped me gain practical skills that I could apply immediately. The explanations were clear and the support was excellent.'],
    ['Amit Verma', 5, 'One of the best learning experiences I have had. The content was detailed, easy to understand, and very useful for real-world applications.'],
    ['Priya Singh', 4, 'The course covered all the important topics thoroughly. I especially appreciated the practical examples and hands-on exercises.'],
    ['Rahul Mehta', 5, 'Excellent course with high-quality content. The instructor explained complex concepts in a simple and engaging manner.'],
    ['Neha Gupta', 5, 'I gained valuable knowledge and confidence after completing this course. Highly recommended for anyone looking to improve their skills.'],
    ['Vikash Kumar', 4, 'The learning materials were comprehensive and easy to follow. I was able to implement what I learned immediately in my projects.'],
    ['Sneha Patel', 5, 'Great course with practical insights and industry-relevant content. It exceeded my expectations in every aspect.'],
    ['Arjun Tiwari', 5, 'The instructor’s teaching style made learning enjoyable. The course provided both theoretical knowledge and practical experience.'],
    ['Pooja Mishra', 5, 'A very informative and professionally designed course. The lessons were clear, concise, and highly valuable.'],
    ['Ramya Sharma', 4, 'Morem ipsum dolor sit amet, consectetur to fore adipiscing elit, sed do eiusmod id the tempor leo id incididunt ut labore et sed dolore magna aliqua ut enim ad minim veniam, exercitation.', false],
  ] as [string, number, string, boolean?][]
).map(([name, rating, text, active = true], i) => ({
  name,
  photo: DEFAULT_PHOTO,
  text,
  rating,
  order: i + 1,
  active,
}));

// Runs once per database: the flag stops deleted defaults from coming back.
async function seedDefaultsOnce(db: Db): Promise<void> {
  const { upsertedCount } = await db
    .collection<{ _id: string; seededAt: Date }>('seedFlags')
    .updateOne({ _id: SEED_FLAG }, { $setOnInsert: { seededAt: new Date() } }, { upsert: true });
  if (upsertedCount === 0) return;
  if ((await db.collection(COLLECTION).countDocuments({}, { limit: 1 })) > 0) return;
  await db.collection(COLLECTION).insertMany(DEFAULT_TESTIMONIALS.map((t) => ({ ...t })));
}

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
  await seedDefaultsOnce(db);
  const docs = await db.collection(COLLECTION).find({}).sort({ order: 1, name: 1 }).toArray();
  return docs.map((d) => shape(d as Record<string, unknown>));
}

export async function getActiveTestimonials(): Promise<Testimonial[]> {
  const db = await getDb();
  await seedDefaultsOnce(db);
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
