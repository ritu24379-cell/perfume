import React, { useState } from 'react';
import { useCart } from '../context/CartContext';

const ContactUs = () => {
  const { showToast } = useCart();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'consultation',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.name && formData.email && formData.message) {
      setSubmitted(true);
      showToast('Inquiry delivered to our Paris Concierge.');
      setFormData({ name: '', email: '', subject: 'consultation', message: '' });
    }
  };

  return (
    <div className="flex flex-col w-full pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="pt-6 pb-6 border-b border-surface-container-high">
        <span className="font-label-sm text-xs text-secondary tracking-widest uppercase font-semibold">
          Private Client Care
        </span>
        <h1 className="font-headline text-3xl sm:text-4xl text-primary-container mt-1">
          Atelier Concierge &amp; Salons
        </h1>
        <p className="font-body text-xs sm:text-sm text-on-surface-variant mt-1">
          Whether inquiring about rare harvest batches, bespoke flacon engraving, or boutique appointments.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mt-10">
        
        {/* Left Column: Contact Form */}
        <div className="lg:col-span-7">
          <div className="p-6 sm:p-8 rounded-2xl bg-surface-container-low border border-outline-variant/30 space-y-6 shadow-sm">
            <div>
              <h2 className="font-headline text-2xl text-primary-container">
                Dispatch an Olfactory Inquiry
              </h2>
              <p className="text-xs sm:text-sm text-outline mt-1">
                Our bespoke advisory salon replies to all requests within 24 business hours.
              </p>
            </div>

            {submitted ? (
              <div className="p-6 rounded-xl bg-secondary-fixed/40 border border-secondary text-primary-container space-y-2 text-center animate-fade-in">
                <span className="material-symbols-outlined text-4xl text-secondary">mark_email_read</span>
                <h3 className="font-headline-sm text-lg">Thank You, Private Client</h3>
                <p className="text-xs text-on-surface-variant max-w-md mx-auto">
                  Your message has been received by our head sommelier in Paris. A senior concierge will be in touch shortly.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-3 px-4 py-2 rounded-lg bg-primary-container text-surface text-xs font-label-md uppercase tracking-wider"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-label-md text-outline uppercase tracking-wider mb-1">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Lady Vivienne Claire"
                      className="w-full bg-surface-container-lowest border border-outline-variant/40 rounded-xl px-3.5 py-2.5 text-sm font-body text-primary-container focus:outline-none focus:border-secondary"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-label-md text-outline uppercase tracking-wider mb-1">
                      Private Email
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="client@domain.com"
                      className="w-full bg-surface-container-lowest border border-outline-variant/40 rounded-xl px-3.5 py-2.5 text-sm font-body text-primary-container focus:outline-none focus:border-secondary"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-label-md text-outline uppercase tracking-wider mb-1">
                    Nature of Inquiry
                  </label>
                  <select
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full bg-surface-container-lowest border border-outline-variant/40 rounded-xl px-3.5 py-2.5 text-sm font-body text-primary-container focus:outline-none focus:border-secondary cursor-pointer"
                  >
                    <option value="consultation">Bespoke Olfactory Consultation</option>
                    <option value="allocation">Private Batch Allocation Inquiry</option>
                    <option value="engraving">Gold Flacon Calligraphy &amp; Engraving</option>
                    <option value="salon">Boutique Appointment (Paris / London / NYC)</option>
                    <option value="order">Order Tracking Assistance</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-label-md text-outline uppercase tracking-wider mb-1">
                    Your Message &bull; Preferred Scent Notes
                  </label>
                  <textarea
                    rows="4"
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Describe your desired aroma profile, event, or inquiry..."
                    className="w-full bg-surface-container-lowest border border-outline-variant/40 rounded-xl p-3 text-sm font-body text-primary-container focus:outline-none focus:border-secondary"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-primary-container text-surface hover:bg-secondary font-label-lg text-xs uppercase tracking-widest font-bold shadow-md transition-all active:scale-98"
                >
                  Dispatch to Paris Atelier
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Right Column: Boutique Salons & Client Line */}
        <div className="lg:col-span-5 space-y-6">
          <div className="p-6 sm:p-8 rounded-2xl bg-surface-container-low border border-outline-variant/30 space-y-6 shadow-sm">
            <h2 className="font-headline text-2xl text-primary-container border-b border-surface-container-high pb-3">
              Maison Salons
            </h2>

            {/* Boutique 1 */}
            <div className="space-y-1">
              <span className="font-label-sm text-xs text-secondary uppercase font-bold tracking-widest">
                Paris Atelier Flagship
              </span>
              <p className="font-headline-sm text-base text-primary-container">
                14 Rue du Faubourg Saint-Honoré, 75008 Paris
              </p>
              <p className="text-xs text-outline">
                Monday – Saturday: 10:00 – 19:30 &bull; Private Appointments by Invitation
              </p>
            </div>

            {/* Boutique 2 */}
            <div className="space-y-1 border-t border-surface-container-high pt-4">
              <span className="font-label-sm text-xs text-secondary uppercase font-bold tracking-widest">
                London Mayfair Salon
              </span>
              <p className="font-headline-sm text-base text-primary-container">
                22 New Bond Street, Mayfair, London W1S 2TF
              </p>
              <p className="text-xs text-outline">
                Monday – Saturday: 10:00 – 19:00
              </p>
            </div>

            {/* Boutique 3 */}
            <div className="space-y-1 border-t border-surface-container-high pt-4">
              <span className="font-label-sm text-xs text-secondary uppercase font-bold tracking-widest">
                New York Madison Avenue
              </span>
              <p className="font-headline-sm text-base text-primary-container">
                740 Madison Avenue, New York, NY 10065
              </p>
              <p className="text-xs text-outline">
                Monday – Sunday: 11:00 – 18:00
              </p>
            </div>

            {/* Direct Line */}
            <div className="border-t border-surface-container-high pt-4 space-y-2">
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-secondary text-[20px]">call</span>
                <span className="text-sm font-semibold text-primary-container">+33 1 42 68 55 00</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-secondary text-[20px]">mail</span>
                <span className="text-sm font-semibold text-primary-container">concierge@perfumeparadise.com</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactUs;

