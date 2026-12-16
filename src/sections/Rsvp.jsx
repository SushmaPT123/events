import React, { useState } from 'react';

export default function Rsvp({ invite }) {
  const [form, setForm] = useState({ name: '', attending: 'yes' });
  const [state, setState] = useState('idle'); // idle | sending | done | error

  const submit = async (e) => {
    e.preventDefault();
    setState('sending');
    try {
      const res = await fetch(invite.rsvpEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error('bad status');
      setState('done');
    } catch {
      setState('error');
    }
  };

  if (state === 'done') {
    return (
      <section className="section">
        <h2>Thank you!</h2>
        <p className="muted">We can't wait to celebrate with you.</p>
      </section>
    );
  }

  return (
    <section className="section">
      <p className="caps small">We would love to hear from you</p>
      <h2>Kindly RSVP</h2>
      <form className="rsvp" onSubmit={submit}>
        <input
          required
          placeholder="Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <select value={form.attending} onChange={(e) => setForm({ ...form, attending: e.target.value })}>
          <option value="yes">Yes, attending</option>
          <option value="no">No, sorry</option>
        </select>
        <button className="btn" disabled={state === 'sending'}>
          {state === 'sending' ? 'Sending…' : 'Submit RSVP'}
        </button>
        {state === 'error' && <p className="muted">Couldn't send. Please try again.</p>}
      </form>
    </section>
  );
}
