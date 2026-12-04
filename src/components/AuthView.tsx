import { useState, type FormEvent } from 'react';
import { loginUser, registerUser, type UserProfile } from '../storage/authStorage';

interface AuthViewProps {
  onAuthSuccess: (user: UserProfile) => void;
}

export function AuthView({ onAuthSuccess }: AuthViewProps) {
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (mode === 'register') {
      if (!fullName.trim() || !email.trim() || !password) {
        setError('Completa todos los campos obligatorios.');
        return;
      }
      if (password.length < 4) {
        setError('La contraseña debe tener al menos 4 caracteres.');
        return;
      }
      if (password !== confirmPassword) {
        setError('Las contraseñas no coinciden.');
        return;
      }

      const result = registerUser(fullName, email, password);
      if (!result.ok || !result.user) {
        setError(result.message || 'No se pudo completar el registro.');
        return;
      }
      onAuthSuccess(result.user);
      return;
    }

    const logged = loginUser(email, password);
    if (!logged) {
      setError('Correo o contraseña incorrectos.');
      return;
    }
    onAuthSuccess(logged);
  };

  return (
    <div style={{ maxWidth: 420, margin: '40px auto', padding: 24 }}>
      <h2>{mode === 'login' ? 'Iniciar Sesión' : 'Crear Cuenta'}</h2>

      <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
        <button type="button" onClick={() => { setMode('login'); setError(null); }}>
          Login
        </button>
        <button type="button" onClick={() => { setMode('register'); setError(null); }}>
          Registro
        </button>
      </div>

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {mode === 'register' && (
          <label>
            Nombre completo
            <input
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              required
            />
          </label>
        )}

        <label>
          Correo electrónico
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </label>

        <label>
          Contraseña
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </label>

        {mode === 'register' && (
          <label>
            Confirmación de contraseña
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
            />
          </label>
        )}

        {error && <p style={{ color: 'crimson' }}>{error}</p>}

        <button type="submit">
          {mode === 'login' ? 'Entrar' : 'Registrarme'}
        </button>
      </form>
    </div>
  );
}