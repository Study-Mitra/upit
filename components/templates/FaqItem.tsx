import type { Faq } from '@/lib/models/faqs';

export default function FaqItem({ faq, index, parentId }: { faq: Faq; index: number; parentId: string }) {
  const open = index === 0;
  const headingId = `home-faq-heading-${index}`;
  const collapseId = `home-faq-collapse-${index}`;
  return (
    <div className="accordion-item card">
      <h2 className="accordion-header card-header" id={headingId}>
        <button
          className={`accordion-button${open ? '' : ' collapsed'}`}
          type="button"
          data-bs-toggle="collapse"
          data-bs-target={`#${collapseId}`}
          aria-expanded={open}
          aria-controls={collapseId}
        >
          {faq.question}
        </button>
      </h2>
      <div
        id={collapseId}
        className={`accordion-collapse collapse${open ? ' show' : ''}`}
        aria-labelledby={headingId}
        data-bs-parent={`#${parentId}`}
      >
        <div className="accordion-body card-body">
          <p>{faq.answer}</p>
        </div>
      </div>
    </div>
  );
}
