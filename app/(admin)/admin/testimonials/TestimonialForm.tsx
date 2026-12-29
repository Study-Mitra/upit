'use client';

import { useActionState } from 'react';
import { addTestimonial, editTestimonial, type SaveState } from './actions';
import type { Testimonial } from '@/lib/models/testimonials';

const INITIAL: SaveState = { error: null };

export default function TestimonialForm({
  testimonial,
  mode,
  saved,
}: {
  testimonial: Partial<Testimonial>;
  mode: 'create' | 'edit';
  saved?: boolean;
}) {
  const [state, formAction, pending] = useActionState(
    mode === 'create' ? addTestimonial : editTestimonial,
    INITIAL
  );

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

      {mode === 'edit' ? <input type="hidden" name="id" value={testimonial.id} /> : null}

      <div className="a-card a-card-pad" style={{ marginBottom: 18 }}>
        <div className="a-row">
          <div className="a-field">
            <label htmlFor="name">Student name *</label>
            <input
              className="a-input"
              id="name"
              name="name"
              defaultValue={testimonial.name ?? ''}
              required
            />
          </div>
          <div className="a-field">
            <label htmlFor="photo">
              Photo URL<span className="a-hint">paste a link</span>
            </label>
            <input
              className="a-input"
              id="photo"
              name="photo"
              defaultValue={testimonial.photo ?? ''}
              placeholder="/new-assets/img/testimonials/Ramya Sharma_testimonials.jpg"
            />
          </div>
        </div>

        <div className="a-field">
          <label htmlFor="text">Review *</label>
          <textarea
            className="a-textarea"
            id="text"
            name="text"
            defaultValue={testimonial.text ?? ''}
            required
            style={{ minHeight: 110 }}
          />
        </div>

        <div className="a-row">
          <div className="a-field">
            <label htmlFor="rating">Rating</label>
            <select
              className="a-select"
              id="rating"
              name="rating"
              defaultValue={String(testimonial.rating ?? 5)}
            >
              {[5, 4, 3, 2, 1].map((n) => (
                <option key={n} value={n}>
                  {n} star{n > 1 ? 's' : ''}
                </option>
              ))}
            </select>
          </div>
          <div className="a-field">
            <label htmlFor="order">
              Order<span className="a-hint">lower shows first</span>
            </label>
            <input
              className="a-input"
              id="order"
              name="order"
              type="number"
              defaultValue={testimonial.order ?? 0}
            />
          </div>
        </div>

        <label style={{ display: 'flex', gap: 8, fontWeight: 400, fontSize: 14 }}>
          <input type="checkbox" name="active" defaultChecked={testimonial.active ?? true} />
          <span>Show on homepage</span>
        </label>
      </div>

      <div className="a-toolbar">
        <button className="a-btn a-btn-primary" type="submit" disabled={pending}>
          {pending ? 'Saving…' : mode === 'create' ? 'Add testimonial' : 'Save changes'}
        </button>
        <a className="a-btn" href="/admin/testimonials">
          Cancel
        </a>
        <a className="a-btn" href="/" target="_blank" rel="noreferrer">
          View homepage
        </a>
      </div>
    </form>
  );
}
