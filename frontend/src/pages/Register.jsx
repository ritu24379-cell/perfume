import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

const LOGO_URL = "https://lh3.googleusercontent.com/aida-public/AB6AXuDiOLDVvTbXgdOif331MhuveASYDsoAci28Wcg5D6XYUlz7Hy1xYI_R512ozhMfaLLK_F9L9rXI4_gtBdJUZaR5d9Q4wFlv7fuK9KsC1d6IXbuqpfTS_-rgqYz0xKWh6dTzoaYld_6naxoGoVCFXcJ8Xd0bXhX3dgqVyHBgGAgE06omL6EXYbRKfuogLOCmDiayRNt0Usl3IrtjExpzS2KSxT4WxonAdPEi7S0xfII";

const NOTES_LIST = [
  'Mysore Sandalwood',
  'Damask Rose',
  'Black Oud',
  'Calabrian Bergamot',
  'Bourbon Vanilla',
  'Iris Butter',
  'Ambergris',
  'Orange Blossom'
];

const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    preferredNotes: ['Mysore Sandalwood', 'Damask Rose']
  });

  const { register } = useAuth();
  const { showToast } = useCart();
  const navigate = useNavigate();

  const toggleNote = (note) => {
    setFormData(prev => {
      const exists = prev.preferredNotes.includes(note);
      return {
        ...prev,
        preferredNotes: exists
          ? prev.preferredNotes.filter(n => n !== note)
          : [...prev.preferredNotes, note]
      };
    });
  };

  const handleRegister = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.password) return;

    register(formData);
    showToast('Bienvenue to Perfume Paradise. Your VIP membership has been established.');
    navigate('/profile');
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[75vh] py-12 px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-lg space-y-6 bg-surface-container-low p-8 sm:p-10 rounded-3xl border border-outline-variant/30 shadow-xl">
        {/* Header */}
        <div className="flex flex-col items-center text-center space-y-2">
          <img src={LOGO_URL} alt="Perfume Paradise" className="h-10 w-auto object-contain mb-1" />
          <span className="font-label-sm text-xs text-secondary uppercase tracking-widest font-semibold">
            Atelier Membership Invitation
          </span>
          <h2 className="font-headline text-3xl text-primary-container">
            Request Private Membership
          </h2>
          <p className="font-body text-xs text-outline max-w-sm">
            Enter the inner circle of French high-perfumery. Receive confidential allocations, bespoke samples, and private salon privileges.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleRegister} className="space-y-4">
          <div>
            <label className="block text-xs font-label-md text-outline uppercase tracking-wider mb-1">
              Full Legal Name / Salutation
            </label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="e.g. Lady Vivienne Claire"
              className="w-full bg-surface-container-lowest border border-outline-variant/40 rounded-xl px-4 py-2.5 text-sm font-body text-primary-container focus:outline-none focus:border-secondary"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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
                className="w-full bg-surface-container-lowest border border-outline-variant/40 rounded-xl px-4 py-2.5 text-sm font-body text-primary-container focus:outline-none focus:border-secondary"
              />
            </div>
            <div>
              <label className="block text-xs font-label-md text-outline uppercase tracking-wider mb-1">
                Telephone
              </label>
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                placeholder="+33 1 42 68 55 00"
                className="w-full bg-surface-container-lowest border border-outline-variant/40 rounded-xl px-4 py-2.5 text-sm font-body text-primary-container focus:outline-none focus:border-secondary"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-label-md text-outline uppercase tracking-wider mb-1">
              Create Passkey Code
            </label>
            <input
              type="password"
              required
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              placeholder="Minimum 8 characters"
              className="w-full bg-surface-container-lowest border border-outline-variant/40 rounded-xl px-4 py-2.5 text-sm font-body text-primary-container focus:outline-none focus:border-secondary"
            />
          </div>

          {/* Scent Accord Preferences */}
          <div className="space-y-2 pt-2">
            <label className="block text-xs font-label-md text-outline uppercase tracking-wider">
              Preferred Olfactory Accords (Select all that entice you)
            </label>
            <div className="flex flex-wrap gap-2">
              {NOTES_LIST.map(note => {
                const isSelected = formData.preferredNotes.includes(note);
                return (
                  <button
                    key={note}
                    type="button"
                    onClick={() => toggleNote(note)}
                    className={`px-3 py-1.5 rounded-full text-xs font-label-md transition-all ${
                      isSelected
                        ? 'bg-secondary text-surface font-semibold shadow-xs'
                        : 'bg-surface-container-lowest text-on-surface-variant hover:bg-secondary-fixed/30'
                    }`}
                  >
                    {note} {isSelected ? '✓' : '+'}
                  </button>
                );
              })}
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3.5 rounded-xl bg-primary-container text-surface hover:bg-secondary font-label-lg text-xs uppercase tracking-widest font-bold shadow-md transition-all active:scale-98 mt-2"
          >
            Establish Membership
          </button>
        </form>

        <p className="text-center text-xs text-outline pt-2 border-t border-surface-container-high">
          Already hold a Private Salon Account?{' '}
          <Link to="/login" className="text-secondary font-semibold hover:underline">
            Authenticate Here
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;

