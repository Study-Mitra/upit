import { redirect } from 'next/navigation';
import { getSession } from '@/lib/admin/auth';
import { getCounts } from '@/lib/admin/counts';
import { getFaqs } from '@/lib/models/faqs';
import AdminShell from '@/components/admin/AdminShell';

export const metadata = {
  title: 'FAQs — UPIT College of Education Admin',
  robots: { index: false, follow: false },
};

export const dynamic = 'force-dynamic';

export default async function FaqsPage() {
  const session = await getSession();
  if (!session) redirect('/admin/login?next=%2Fadmin%2Ffaqs');

  const [counts, faqs] = await Promise.all([getCounts(), getFaqs()]);
  const shown = faqs.filter((f) => f.active).length;

  return (
    <AdminShell
      current="faqs"
      email={session.email}
      counts={counts}
      title="FAQs"
      subtitle={`${shown} of ${faqs.length} shown on the homepage. Changes go live immediately.`}
      actions={
        <a className="a-btn a-btn-primary" href="/admin/faqs/new">
          Add FAQ
        </a>
      }
    >
      <div className="a-card a-table-wrap">
        <table className="a-table">
          <thead>
            <tr>
              <th>Order</th>
              <th>Question</th>
              <th>Answer</th>
              <th>Status</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {faqs.map((f) => (
              <tr key={f.id}>
                <td>{f.order}</td>
                <td>
                  <a href={`/admin/faqs/${f.id}`}>{f.question}</a>
                </td>
                <td style={{ color: 'var(--a-muted)', maxWidth: 420 }}>
                  {f.answer.length > 90 ? `${f.answer.slice(0, 90)}…` : f.answer}
                </td>
                <td>
                  {f.active ? (
                    <span className="a-badge a-badge-closed">shown</span>
                  ) : (
                    <span className="a-badge">hidden</span>
                  )}
                </td>
                <td style={{ textAlign: 'right' }}>
                  <a className="a-btn" href={`/admin/faqs/${f.id}`}>
                    Edit
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {faqs.length === 0 ? (
          <div className="a-empty">No FAQs yet. The homepage hides the section until one is added.</div>
        ) : null}
      </div>
    </AdminShell>
  );
}
