'use client';

import { useActionState } from 'react';
import { addFaq, editFaq, type SaveState } from './actions';
import type { Faq } from '@/lib/models/faqs';

const INITIAL: SaveState = { error: null };

export default function FaqForm({
  faq,
  mode,
  saved,
}: {
  faq: Partial<Faq>;
  mode: 'create' | 'edit';
  saved?: boolean;
}) {
  const [state, formAction, pending] = useActionState(mode === 'create' ? addFaq : editFaq, INITIAL);

  return (
    <form action={formAction}>
      {state.error ? (
        <p className="a-msg a-msg-error" role="alert">
          {state.error}
        </p>
      ) : null}
      {state.ok || saved ? (
        <p className="a-msg a-msg-success" role="status">
          Saved. The homepage is updated.
        </p>
      ) : null}

      {mode === 'edit' ? <input type="hidden" name="id" value={faq.id} /> : null}

      <div className="a-card a-card-pad" style={{ marginBottom: 18 }}>
        <div className="a-field">
          <label htmlFor="question">Question *</label>
          <input className="a-input" id="question" name="question" defaultValue={faq.question ?? ''} required />
        </div>

        <div className="a-field">
          <label htmlFor="answer">Answer *</label>
          <textarea
            className="a-textarea"
            id="answer"
            name="answer"
            defaultValue={faq.answer ?? ''}
            required
            style={{ minHeight: 110 }}
          />
        </div>

        <div className="a-row">
          <div className="a-field">
            <label htmlFor="order">
              Order<span className="a-hint">lower shows first; the first one opens by default</span>
            </label>
            <input className="a-input" id="order" name="order" type="number" defaultValue={faq.order ?? 0} />
          </div>
        </div>

        <label style={{ display: 'flex', gap: 8, fontWeight: 400, fontSize: 14 }}>
          <input type="checkbox" name="active" defaultChecked={faq.active ?? true} />
          <span>Show on homepage</span>
        </label>
      </div>

      <div className="a-toolbar">
        <button className="a-btn a-btn-primary" type="submit" disabled={pending}>
          {pending ? 'Saving…' : mode === 'create' ? 'Add FAQ' : 'Save changes'}
        </button>
        <a className="a-btn" href="/admin/faqs">
          Cancel
        </a>
        <a className="a-btn" href="/" target="_blank" rel="noreferrer">
          View homepage
        </a>
      </div>
    </form>
  );
}
