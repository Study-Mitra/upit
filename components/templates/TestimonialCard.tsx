import type { Testimonial } from '@/lib/models/testimonials';

export default function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <div className="single-column-20">
      <div className="rbt-testimonial-box">
        <div className="inner">
          <div className="clint-info-wrapper">
            {testimonial.photo ? (
              <div className="thumb">
                <img src={testimonial.photo} alt={testimonial.name} />
              </div>
            ) : null}
            <div className="client-info">
              <h5 className="title">{testimonial.name}</h5>
            </div>
          </div>
          <div className="d-flex align-items-center fs-12 mb-2">
            {[1, 2, 3, 4, 5].map((n) => (
              <i
                key={n}
                className={`${n <= testimonial.rating ? 'fas' : 'far'} fa-star text-warning`}
              ></i>
            ))}
          </div>
          <div className="description">
            <p className="subtitle-3">{testimonial.text}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
