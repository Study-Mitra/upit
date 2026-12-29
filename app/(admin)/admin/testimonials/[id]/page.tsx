import { notFound, redirect } from 'next/navigation';
import { getSession } from '@/lib/admin/auth';
import { getCounts } from '@/lib/admin/counts';
import { getTestimonial } from '@/lib/models/testimonials';
import AdminShell from '@/components/admin/AdminShell';
import TestimonialForm from '../TestimonialForm';
import { removeTestimonial } from '../actions';

export const metadata = {
  title: 'Edit testimonial — UPIT College of Education Admin',
  robots: { index: false, follow: false },
};

export const dynamic = 'force-dynamic';

export default async function EditTestimonialPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ saved?: string }>;
}) {
  const { id } = await params;
  const { saved } = await searchParams;

  const session = await getSession();
  if (!session) redirect(`/admin/login?next=%2Fadmin%2Ftestimonials%2F${encodeURIComponent(id)}`);

  const [counts, testimonial] = await Promise.all([getCounts(), getTestimonial(id)]);
  if (!testimonial) notFound();

  return (
    <AdminShell
      current="testimonials"
      email={session.email}
      counts={counts}
      title={testimonial.name}
      subtitle="Changes go live on the homepage immediately."
      actions={
        <form action={removeTestimonial}>
          <input type="hidden" name="id" value={testimonial.id} />
          <button className="a-btn a-btn-danger" type="submit">
            Delete
          </button>
        </form>
      }
    >
      <TestimonialForm mode="edit" testimonial={testimonial} saved={saved === '1'} />
    </AdminShell>
  );
}
