import React, { useState } from "react";

const empty = { name: "", email: "", subject: "", message: "" };

const Contact = () => {
  const [formData, setFormData] = useState(empty);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    setSubmitted(true);
    setFormData(empty);
  };

  return (
    <div className="page py-12 sm:py-16">
      <h1 className="page-title">Contact us</h1>
      <p className="mt-4 max-w-xl text-lg text-steel">
        Questions about a product, an order or a return? Send a message and we'll reply within one business day.
      </p>

      <div className="mt-12 grid gap-14 lg:grid-cols-[1fr_20rem]">
        <section aria-labelledby="form-title" className="max-w-2xl">
          <h2 id="form-title" className="sr-only">Send a message</h2>
          {submitted ? (
            <div role="status" className="panel p-8">
              <p className="text-lg font-bold">Message sent</p>
              <p className="mt-1 text-steel">We'll reply to your email within one business day.</p>
              <button onClick={() => setSubmitted(false)} className="btn-quiet mt-4 text-signal">Send another message</button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="c-name" className="field-label">Name</label>
                <input id="c-name" name="name" autoComplete="name" value={formData.name} onChange={handleChange} required className="field" />
              </div>
              <div>
                <label htmlFor="c-email" className="field-label">Email</label>
                <input id="c-email" type="email" name="email" autoComplete="email" value={formData.email} onChange={handleChange} required className="field" />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="c-subject" className="field-label">Subject</label>
                <input id="c-subject" name="subject" value={formData.subject} onChange={handleChange} required className="field" placeholder="Order number or product name" />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="c-message" className="field-label">Message</label>
                <textarea id="c-message" name="message" rows="6" value={formData.message} onChange={handleChange} required className="field resize-y" />
              </div>
              <div className="sm:col-span-2">
                <button type="submit" disabled={isSubmitting} className="btn-primary px-8">
                  {isSubmitting ? "Sending…" : "Send message"}
                </button>
              </div>
            </form>
          )}
        </section>

        <aside className="space-y-8 text-[0.95rem]">
          <div>
            <h2 className="font-bold">Email</h2>
            <a href="mailto:support@ecommerce.com" className="text-signal hover:text-signal-deep">support@ecommerce.com</a>
          </div>
          <div>
            <h2 className="font-bold">Phone</h2>
            <a href="tel:+15551234567" className="num text-signal hover:text-signal-deep">(555) 123-4567</a>
          </div>
          <div>
            <h2 className="font-bold">Address</h2>
            <address className="not-italic text-steel">123 Commerce Street<br />City, State 12345<br />United States</address>
          </div>
          <div>
            <h2 className="font-bold">Hours</h2>
            <dl className="num grid grid-cols-[6rem_1fr] gap-y-1 text-steel">
              <dt>Mon–Fri</dt><dd>9:00 am – 6:00 pm</dd>
              <dt>Saturday</dt><dd>10:00 am – 4:00 pm</dd>
              <dt>Sunday</dt><dd>Closed</dd>
            </dl>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default Contact;
