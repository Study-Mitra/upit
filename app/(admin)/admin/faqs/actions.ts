'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { getSession } from '@/lib/admin/auth';
import { sanitizeText } from '@/lib/admin/sanitize';
import { createFaq, updateFaq, deleteFaq, getFaq, type FaqInput } from '@/lib/models/faqs';

export type SaveState = { error: string | null; ok?: boolean };

async function requireSession() {
  const session = await getSession();
  if (!session) redirect('/admin/login?next=%2Fadmin%2Ffaqs');
  return session;
}

function readFields(formData: FormData): FaqInput {
  const order = Math.round(Number(formData.get('order')));
  return {
    question: sanitizeText(String(formData.get('question') ?? '')),
    answer: sanitizeText(String(formData.get('answer') ?? '')),
    order: Number.isFinite(order) ? order : 0,
    active: formData.get('active') === 'on',
  };
}

function validate(fields: FaqInput): string | null {
  if (!fields.question) return 'Question is required.';
  if (!fields.answer) return 'Answer is required.';
  return null;
}

export async function addFaq(_prev: SaveState, formData: FormData): Promise<SaveState> {
  await requireSession();
  const fields = readFields(formData);
  const error = validate(fields);
  if (error) return { error };

  const id = await createFaq(fields);
  revalidatePath('/');
  redirect(`/admin/faqs/${id}?saved=1`);
}

export async function editFaq(_prev: SaveState, formData: FormData): Promise<SaveState> {
  await requireSession();
  const id = String(formData.get('id') ?? '');
  if (!(await getFaq(id))) return { error: 'That FAQ no longer exists.' };

  const fields = readFields(formData);
  const error = validate(fields);
  if (error) return { error };

  await updateFaq(id, fields);
  revalidatePath('/');
  return { error: null, ok: true };
}

export async function removeFaq(formData: FormData): Promise<void> {
  await requireSession();
  const id = String(formData.get('id') ?? '');
  if (id) {
    await deleteFaq(id);
    revalidatePath('/');
  }
  redirect('/admin/faqs');
}
