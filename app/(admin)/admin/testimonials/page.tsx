import { redirect } from 'next/navigation';
import { getSession } from '@/lib/admin/auth';
import { getCounts } from '@/lib/admin/counts';
import { getTestimonials } from '@/lib/models/testimonials';
import AdminShell from '@/components/admin/AdminShell';

export const metadata = {
  title: 'Testimonials — UPIT College of Education Admin',
  robots: { index: false, follow: false },
};

export const dynamic = 'force-dynamic';

export default async function TestimonialsPage() {
  const session = await getSession();
  if (!session) redirect('/admin/login?next=%2Fadmin%2Ftestimonials');

  const [counts, testimonials] = await Promise.all([getCounts(), getTestimonials()]);
  const shown = testimonials.filter((t) => t.active).length;

  return (
    <AdminShell
      current="testimonials"
      email={session.email}
      counts={counts}
      title="Testimonials"
      subtitle={`${shown} of ${testimonials.length} shown on the homepage. Changes go live immediately.`}
      actions={
        <a className="a-btn a-btn-primary" href="/admin/testimonials/new">
          Add testimonial
        </a>
      }
    >
      <div className="a-card a-table-wrap">
        <table className="a-table">
          <thead>
            <tr>
              <th>Order</th>
              <th>Name</th>
              <th>Review</th>
              <th>Rating</th>
              <th>Status</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {testimonials.map((t) => (
              <tr key={t.id}>
                <td>{t.order}</td>
                <td style={{ whiteSpace: 'nowrap' }}>
                  <a href={`/admin/testimonials/${t.id}`}>{t.name}</a>
                </td>
                <td style={{ color: 'var(--a-muted)', maxWidth: 420 }}>
                  {t.text.length > 90 ? `${t.text.slice(0, 90)}…` : t.text}
                </td>
                <td>{t.rating}/5</td>
                <td>
                  {t.active ? (
                    <span className="a-badge a-badge-closed">shown</span>
                  ) : (
                    <span className="a-badge">hidden</span>
                  )}
                </td>
                <td style={{ textAlign: 'right' }}>
                  <a className="a-btn" href={`/admin/testimonials/${t.id}`}>
                    Edit
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {testimonials.length === 0 ? (
          <div className="a-empty">No testimonials yet. The homepage hides the section until one is added.</div>
        ) : null}
      </div>
    </AdminShell>
  );
}
