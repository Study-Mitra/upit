import { redirect } from 'next/navigation';
import { getSession } from '@/lib/admin/auth';
import { getCounts } from '@/lib/admin/counts';
import AdminShell from '@/components/admin/AdminShell';
import FaqForm from '../FaqForm';

export const metadata = {
  title: 'Add FAQ — UPIT College of Education Admin',
  robots: { index: false, follow: false },
};

export const dynamic = 'force-dynamic';

export default async function NewFaqPage() {
  const session = await getSession();
  if (!session) redirect('/admin/login?next=%2Fadmin%2Ffaqs%2Fnew');

  const counts = await getCounts();

  return (
    <AdminShell
      current="faqs"
      email={session.email}
      counts={counts}
      title="Add FAQ"
      subtitle="Shown in the Frequently Asked Questions section on the homepage."
    >
      <FaqForm mode="create" faq={{}} />
    </AdminShell>
  );
}
