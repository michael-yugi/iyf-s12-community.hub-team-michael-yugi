import { useState } from 'react';
import Button from './components/Button';
import Input from './components/Input';

export default function App() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const emailError =
    email && !email.includes('@') ? 'Please enter a valid email address.' : '';

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <main style={{ maxWidth: '640px', margin: '2rem auto', padding: '0 1rem' }}>
      <h1>UI Component Test: Button & Input</h1>

      <section style={{ marginBottom: '2rem' }}>
        <h2>Button Variants & States</h2>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
          <Button variant="primary" onClick={() => alert('Primary clicked')}>
            Primary
          </Button>
          <Button variant="secondary" onClick={() => alert('Secondary clicked')}>
            Secondary
          </Button>
          <Button variant="danger" onClick={() => alert('Danger clicked')}>
            Danger
          </Button>
          <Button variant="primary" disabled>
            Disabled
          </Button>
          <Button variant="primary" size="sm">
            Small
          </Button>
          <Button variant="primary" size="lg" fullWidth>
            Full Width Large
          </Button>
        </div>
      </section>

      <section>
        <h2>Input States</h2>
        <form onSubmit={handleSubmit}>
          <Input
            label="Full Name"
            name="fullName"
            placeholder="Enter your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            helperText="Shown on your community profile."
            required
          />

          <Input
            label="Email Address"
            name="email"
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            error={emailError}
            required
          />

          <Button type="submit" variant="primary" disabled={Boolean(emailError)}>
            Submit Test Form
          </Button>
        </form>

        {submitted && (
          <p style={{ marginTop: '1rem' }}>
            Submitted Name: <strong>{name || '(empty)'}</strong> | Email:{' '}
            <strong>{email || '(empty)'}</strong>
          </p>
        )}
      </section>
    </main>
  );
}