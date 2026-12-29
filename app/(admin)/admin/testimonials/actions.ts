'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { getSession } from '@/lib/admin/auth';
import { sanitizeText } from '@/lib/admin/sanitize';
import {
  createTestimonial,
  updateTestimonial,
  deleteTestimonial,
  getTestimonial,
  type TestimonialInput,
} from '@/lib/models/testimonials';

export type SaveState = { error: string | null; ok?: boolean };

async function requireSession() {
  const session = await getSession();
  if (!session) redirect('/admin/login?next=%2Fadmin%2Ftestimonials');
  return session;
}

function readFields(formData: FormData): TestimonialInput {
  const rating = Math.round(Number(formData.get('rating')));
  const order = Math.round(Number(formData.get('order')));
  return {
    name: sanitizeText(String(formData.get('name') ?? '')),
    photo: sanitizeText(String(formData.get('photo') ?? '')),
    text: sanitizeText(String(formData.get('text') ?? '')),
    rating: Number.isFinite(rating) ? Math.min(5, Math.max(1, rating)) : 5,
    order: Number.isFinite(order) ? order : 0,
    active: formData.get('active') === 'on',
  };
}

function validate(fields: TestimonialInput): string | null {
  if (!fields.name) return 'Name is required.';
  if (!fields.text) return 'Review text is required.';
  if (/^\s*javascript:/i.test(fields.photo)) return 'Photo URL is not valid.';
  return null;
}

export async function addTestimonial(_prev: SaveState, formData: FormData): Promise<SaveState> {
  await requireSession();
  const fields = readFields(formData);
  const error = validate(fields);
  if (error) return { error };

  const id = await createTestimonial(fields);
  revalidatePath('/');
  redirect(`/admin/testimonials/${id}?saved=1`);
}

export async function editTestimonial(_prev: SaveState, formData: FormData): Promise<SaveState> {
  await requireSession();
  const id = String(formData.get('id') ?? '');
  if (!(await getTestimonial(id))) return { error: 'That testimonial no longer exists.' };

  const fields = readFields(formData);
  const error = validate(fields);
  if (error) return { error };

  await updateTestimonial(id, fields);
  revalidatePath('/');
  return { error: null, ok: true };
}

export async function removeTestimonial(formData: FormData): Promise<void> {
  await requireSession();
  const id = String(formData.get('id') ?? '');
  if (id) {
    await deleteTestimonial(id);
    revalidatePath('/');
  }
  redirect('/admin/testimonials');
}
