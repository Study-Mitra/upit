import { notFound, redirect } from 'next/navigation';
import { getSession } from '@/lib/admin/auth';
import { getCounts } from '@/lib/admin/counts';
import { getFaq } from '@/lib/models/faqs';
import AdminShell from '@/components/admin/AdminShell';
import FaqForm from '../FaqForm';
import { removeFaq } from '../actions';

export const metadata = {
  title: 'Edit FAQ — UPIT College of Education Admin',
  robots: { index: false, follow: false },
};

export const dynamic = 'force-dynamic';

export default async function EditFaqPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ saved?: string }>;
}) {
  const { id } = await params;
  const { saved } = await searchParams;

  const session = await getSession();
  if (!session) redirect(`/admin/login?next=%2Fadmin%2Ffaqs%2F${encodeURIComponent(id)}`);

  const [counts, faq] = await Promise.all([getCounts(), getFaq(id)]);
  if (!faq) notFound();

  return (
    <AdminShell
      current="faqs"
      email={session.email}
      counts={counts}
      title="Edit FAQ"
      subtitle="Changes go live on the homepage immediately."
      actions={
        <form action={removeFaq}>
          <input type="hidden" name="id" value={faq.id} />
          <button className="a-btn a-btn-danger" type="submit">
            Delete
          </button>
        </form>
      }
    >
      <FaqForm mode="edit" faq={faq} saved={saved === '1'} />
    </AdminShell>
  );
}
