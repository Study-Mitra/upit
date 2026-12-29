/**
 * Move the homepage testimonials that used to be hardcoded in HomeContent.tsx into
 * the `testimonials` collection, so the admin can manage them.
 *
 *   node scripts/seed-testimonials.mjs            # dry run
 *   node scripts/seed-testimonials.mjs --apply
 *
 * Does nothing when the collection already has documents, so it is safe to re-run.
 */
import { MongoClient } from 'mongodb';
import { MONGODB_URI as URI, MONGODB_DB as DB } from '../lib/env.mjs';

const APPLY = process.argv.includes('--apply');
const PHOTO = '/new-assets/img/testimonials/Ramya Sharma_testimonials.jpg';

const SEED = [
  ['Ramya Sharma', 5, 'The course was extremely well structured and helped me gain practical skills that I could apply immediately. The explanations were clear and the support was excellent.'],
  ['Amit Verma', 5, 'One of the best learning experiences I have had. The content was detailed, easy to understand, and very useful for real-world applications.'],
  ['Priya Singh', 4, 'The course covered all the important topics thoroughly. I especially appreciated the practical examples and hands-on exercises.'],
  ['Rahul Mehta', 5, 'Excellent course with high-quality content. The instructor explained complex concepts in a simple and engaging manner.'],
  ['Neha Gupta', 5, 'I gained valuable knowledge and confidence after completing this course. Highly recommended for anyone looking to improve their skills.'],
  ['Vikash Kumar', 4, 'The learning materials were comprehensive and easy to follow. I was able to implement what I learned immediately in my projects.'],
  ['Sneha Patel', 5, 'Great course with practical insights and industry-relevant content. It exceeded my expectations in every aspect.'],
  ['Arjun Tiwari', 5, 'The instructor’s teaching style made learning enjoyable. The course provided both theoretical knowledge and practical experience.'],
  ['Pooja Mishra', 5, 'A very informative and professionally designed course. The lessons were clear, concise, and highly valuable.'],
  // Placeholder text from the theme: kept so nothing is lost, but hidden.
  ['Ramya Sharma', 4, 'Morem ipsum dolor sit amet, consectetur to fore adipiscing elit, sed do eiusmod id the tempor leo id incididunt ut labore et sed dolore magna aliqua ut enim ad minim veniam, exercitation.', false],
].map(([name, rating, text, active = true], i) => ({
  name,
  photo: PHOTO,
  text,
  rating,
  order: i + 1,
  active,
}));

const client = await new MongoClient(URI, { serverSelectionTimeoutMS: 5000 }).connect();
const col = client.db(DB).collection('testimonials');

const existing = await col.countDocuments();
console.log(`${APPLY ? 'APPLYING' : 'DRY RUN'} — db "${DB}", testimonials already present: ${existing}`);

if (existing > 0) {
  console.log('Collection is not empty, nothing to do.');
} else {
  SEED.forEach((t) => console.log(`  ${String(t.order).padStart(2)}  ${t.active ? 'shown ' : 'hidden'}  ${t.rating}*  ${t.name}`));
  if (APPLY) {
    const { insertedCount } = await col.insertMany(SEED);
    console.log(`Inserted ${insertedCount}.`);
  } else {
    console.log('Re-run with --apply to insert.');
  }
}

await client.close();
