import { redirect } from 'next/navigation';
import { getSession } from '@/lib/admin/auth';
import { getCounts } from '@/lib/admin/counts';
import AdminShell from '@/components/admin/AdminShell';
import TestimonialForm from '../TestimonialForm';

export const metadata = {
  title: 'Add testimonial — UPIT College of Education Admin',
  robots: { index: false, follow: false },
};

export const dynamic = 'force-dynamic';

export default async function NewTestimonialPage() {
  const session = await getSession();
  if (!session) redirect('/admin/login?next=%2Fadmin%2Ftestimonials%2Fnew');

  const counts = await getCounts();

  return (
    <AdminShell
      current="testimonials"
      email={session.email}
      counts={counts}
      title="Add testimonial"
      subtitle="Shown in the What Our Students Say strip on the homepage."
    >
      <TestimonialForm mode="create" testimonial={{}} />
    </AdminShell>
  );
}
