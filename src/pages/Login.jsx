// ─── Login Page ───────────────────────────────────────────────────────────────

import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../utils/AuthContext';
import Input from '../components/Input';
import Button from '../components/Button';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({ email: '', password: '', role: 'ngo' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState('');

  const handleChange = (field) => (e) => {
    setForm((f) => ({ ...f, [field]: e.target.value }));
    setErrors((e) => ({ ...e, [field]: '' }));
    setServerError('');
  };

  const validate = () => {
    const errs = {};
    if (!form.email) errs.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(form.email)) errs.email = 'Enter a valid email';
    if (!form.password) errs.password = 'Password is required';
    return errs;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }

    setLoading(true);
    setTimeout(() => {
      const result = login(form.email, form.password, form.role);
      setLoading(false);
      if (result.success) {
        navigate(form.role === 'ngo' ? '/ngo/dashboard' : '/volunteer/dashboard');
      } else {
        setServerError(result.error);
      }
    }, 600); // Simulate network delay
  };

  return (
    <div className="min-h-screen bg-snow flex">
      {/* ── Left panel: branding ── */}
      <div className="hidden lg:flex w-1/2 bg-ink flex-col justify-between p-12 relative overflow-hidden">
        {/* Decorative grid */}
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: 'linear-gradient(white 1px, transparent 1px), linear-gradient(90deg, white 1px, transparent 1px)',
            backgroundSize: '40px 40px',
          }}
        />

        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-12">
            <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center">
              <span className="text-ink text-lg font-display font-bold">S</span>
            </div>
            <span className="text-white text-xl font-display font-semibold">Sewa</span>
          </div>

          <h1 className="text-4xl font-display font-semibold text-white leading-tight mb-4">
            Connecting care<br />with communities.
          </h1>
          <p className="text-silver text-sm leading-relaxed max-w-sm">
            A platform bridging NGOs and local volunteers for coordinated,
            impactful relief work across villages.
          </p>
        </div>

        {/* Stats at bottom */}
        <div className="relative z-10 grid grid-cols-3 gap-6">
          {[
            { label: 'Villages Covered', value: '120+' },
            { label: 'Active Volunteers', value: '400+' },
            { label: 'Tasks Completed', value: '2.4k' },
          ].map((s) => (
            <div key={s.label}>
              <p className="text-2xl font-display font-semibold text-white">{s.value}</p>
              <p className="text-xs text-silver mt-0.5">{s.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ── Right panel: form ── */}
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="w-full max-w-md animate-slide-up">
          {/* Mobile logo */}
          <div className="flex items-center gap-2 mb-8 lg:hidden">
            <div className="w-8 h-8 bg-ink rounded-lg flex items-center justify-center">
              <span className="text-white text-sm font-display font-bold">S</span>
            </div>
            <span className="text-ink text-lg font-display font-semibold">Sewa</span>
          </div>

          <h2 className="text-2xl font-display font-semibold text-ink mb-1">Welcome back</h2>
          <p className="text-sm text-muted mb-8">Sign in to your account to continue.</p>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Role selector */}
            <div>
              <p className="text-xs font-mono uppercase tracking-wide text-slate mb-2">I am a…</p>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { value: 'ngo', label: 'NGO', sub: 'Manage villages & volunteers' },
                  { value: 'volunteer', label: 'Volunteer', sub: 'View tasks & updates' },
                ].map((r) => (
                  <button
                    key={r.value}
                    type="button"
                    onClick={() => setForm((f) => ({ ...f, role: r.value }))}
                    className={[
                      'p-3.5 rounded-xl border text-left transition-all duration-200',
                      form.role === r.value
                        ? 'border-ink bg-ink text-white'
                        : 'border-fog bg-white hover:border-silver text-ink',
                    ].join(' ')}
                  >
                    <p className="text-sm font-semibold font-body">{r.label}</p>
                    <p className={`text-xs mt-0.5 ${form.role === r.value ? 'text-silver' : 'text-muted'}`}>
                      {r.sub}
                    </p>
                  </button>
                ))}
              </div>
            </div>

            <Input
              label="Email Address"
              type="email"
              placeholder="you@example.com"
              value={form.email}
              onChange={handleChange('email')}
              error={errors.email}
            />

            <Input
              label="Password"
              type="password"
              placeholder="••••••••"
              value={form.password}
              onChange={handleChange('password')}
              error={errors.password}
            />

            {serverError && (
              <div className="p-3 rounded-lg bg-red-50 border border-red-100">
                <p className="text-xs text-red-600">{serverError}</p>
              </div>
            )}

            <Button type="submit" loading={loading} className="w-full" size="lg">
              Sign In
            </Button>
          </form>

          <p className="text-sm text-center text-muted mt-6">
            Don't have an account?{' '}
            <Link to="/signup" className="text-ink font-medium hover:underline underline-offset-2">
              Sign up
            </Link>
          </p>

          {/* Demo hint */}
          <div className="mt-6 p-3.5 rounded-xl bg-fog border border-silver/50">
            <p className="text-xs text-slate text-center">
              <span className="font-medium text-ink">Demo:</span> Use any email & password (6+ chars). Select a role above.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
