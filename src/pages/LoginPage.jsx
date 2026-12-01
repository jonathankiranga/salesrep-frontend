import React, { useState } from 'react';
import { requestOtp, verifyOtp } from '../utils/api.js';

export default function LoginPage({ onLogin }) {
  const [step, setStep]       = useState('request');
  const [id, setId]           = useState('');
  const [sid, setSid]         = useState('');
  const [code, setCode]       = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState('');

  async function send(e) {
    e.preventDefault(); setLoading(true); setError('');
    try {
      const isEmail = id.includes('@');
      const d = await requestOtp(isEmail ? null : id, isEmail ? id : null);
      setSid(d.session_id); setStep('verify');
    } catch (err) { setError(err.response?.data?.error || 'Failed to send OTP'); }
    setLoading(false);
  }

  async function verify(e) {
    e.preventDefault(); setLoading(true); setError('');
    try {
      const d = await verifyOtp(sid, code);
      sessionStorage.setItem('rep_token', d.session_id);
      sessionStorage.setItem('rep_name',  d.full_name || '');
      onLogin(d);
    } catch (err) { setError(err.response?.data?.error || 'Invalid code'); }
    setLoading(false);
  }

  return (
    <div className="min-h-screen bg-[#f7f4fa] lg:grid lg:grid-cols-2"><aside className="relative hidden min-h-screen overflow-hidden bg-gradient-to-br from-[#38204f] via-[#5d3978] to-[#7b4f9b] px-10 py-12 text-white lg:col-start-1 lg:row-start-1 lg:flex lg:flex-col lg:justify-between xl:px-14">
   <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full border border-white/10" />
   <div className="absolute -bottom-28 -left-20 h-96 w-96 rounded-full border border-white/10" />
   <div className="relative flex items-center gap-3"><div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15 text-xl font-bold">S</div><div><div className="text-lg font-semibold">CBC School Platform</div><div className="text-xs text-white/65">Sales representative workspace</div></div></div>
   <div className="relative max-w-lg py-12"><p className="mb-4 text-xs font-semibold uppercase tracking-[0.24em] text-white/65">Secure portal access</p><h1 className="text-4xl font-bold leading-tight xl:text-5xl">Keep your school relationships moving.</h1><p className="mt-5 max-w-md text-base leading-7 text-white/75">Access assigned schools, monitor onboarding progress and keep track of your sales activities.</p><div className="mt-9 space-y-4"><div className="flex items-center gap-3 text-sm text-white/85"><span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/15 text-xs">✓</span>View assigned schools</div><div className="flex items-center gap-3 text-sm text-white/85"><span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/15 text-xs">✓</span>Track onboarding activity</div><div className="flex items-center gap-3 text-sm text-white/85"><span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/15 text-xs">✓</span>Review commission information</div></div></div>
   <p className="relative text-xs text-white/55">CBC School Platform · Sales representative workspace</p>
 </aside>
      <div className='card mx-auto my-auto w-full max-w-md rounded-3xl border border-[#ece5f1] bg-white p-7 shadow-[0_20px_60px_rgba(56,32,79,0.09)] sm:p-9 lg:col-start-2'><div className='mb-7 hidden lg:block'><p className='mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#8b6aa0]'>Sales representative portal</p><h2 className='text-3xl font-bold tracking-tight text-[#30213f]'>Welcome back</h2><p className='mt-2 text-sm leading-6 text-[#766d7d]'>Sign in to manage your assigned schools and sales activities.</p></div>
        <div className='mb-7 flex items-center gap-3 lg:hidden'>
          <div className='w-10 h-10 rounded-xl flex items-center justify-center' style={{ backgroundColor: '#7B4F9B' }}>
            <span className='text-white font-bold text-lg'>S</span>
          </div>
          <div>
            <div className='font-bold text-lg text-[#30213f]'>Sales Representative Portal</div>
            <div className='text-xs' style={{ color: '#888' }}>Secure sales account access</div>
          </div>
        </div>

        {error && (
          <div className='mb-4 p-3 rounded-lg text-sm' style={{ backgroundColor: '#FFEBEE', color: '#C62828' }}>{error}</div>
        )}

        {step === 'request' ? (
          <form onSubmit={send} className='space-y-4'>
            <div>
              <label className='block text-sm font-medium mb-1' style={{ color: '#555' }}>Phone or Email</label>
              <input required value={id} onChange={e => setId(e.target.value)}
                className='input-field w-full rounded-xl border border-[#ded6e5] px-4 py-3.5 text-sm outline-none focus:border-[#7b4f9b] focus:ring-4 focus:ring-[#7b4f9b]/10' placeholder='254712345678 or name@example.com' autoComplete='username' />
            </div>
            <button type='submit' disabled={loading} className='btn-primary w-full'>
              {loading ? 'Sending...' : 'Send OTP'}
            </button>
          </form>
        ) : (
          <form onSubmit={verify} className='space-y-4'>
            <p className='text-sm mb-2' style={{ color: '#555' }}>Code sent to <strong>{id}</strong></p>
            <input required value={code} onChange={e => setCode(e.target.value)}
              className='input-field w-full rounded-xl border border-[#ded6e5] px-4 py-4 text-center text-2xl tracking-[0.45em] outline-none focus:border-[#7b4f9b] focus:ring-4 focus:ring-[#7b4f9b]/10' maxLength={6} placeholder='------' />
            <button type='submit' disabled={loading} className='btn-primary w-full'>
              {loading ? 'Verifying...' : 'Verify'}
            </button>
            <button type='button' onClick={() => { setStep('request'); setCode(''); setError(''); }}
              className='btn-secondary w-full'>Back</button>
          </form>
        )}
      </div>
    </div>
  );
}
