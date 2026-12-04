import { useState } from 'react';
import {
  saveMockCardData,
  updateUserBalance,
  type UserProfile,
} from '../storage/authStorage';

interface SnailPayModalProps {
  user: UserProfile;
  onClose: () => void;
  onBalanceUpdated: (newBalance: number) => void;
}

export function SnailPayModal({
  user,
  onClose,
  onBalanceUpdated,
}: SnailPayModalProps) {
  const [amount, setAmount] = useState<number>(100);
  const [cardNumber, setCardNumber] = useState('1234123412341234');
  const [expirationDate, setExpirationDate] = useState('12/26');
  const [cvv, setCvv] = useState('543');
  const [fullName, setFullName] = useState(user.fullName);
  const [simulateSystemError, setSimulateSystemError] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [isError, setIsError] = useState(false);

  const handleCharge = async () => {
    setSubmitting(true);
    setMessage(null);
    setIsError(false);

    try {
      const res = await fetch('http://localhost:3001/api/snailpay/charge', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          amount: Number(amount),
          cardNumber,
          expirationDate,
          cvv,
          fullName,
          payerId: user.id,
          payerEmail: user.email,
          simulateSystemError,
        }),
      });

      const data = await res.json();
      saveMockCardData(cardNumber, cvv);

      if (res.ok && data.status === 'SUCCESS') {
        const nextBalance = user.balance + Number(amount);
        updateUserBalance(user.id, nextBalance);
        onBalanceUpdated(nextBalance);
        setMessage(`Recarga aprobada. Código: ${data.authorization_code}`);
      } else {
        setIsError(true);
        setMessage(data.status_detail || 'La operación no fue aprobada.');
      }
    } catch {
      setIsError(true);
      setMessage('No se pudo conectar con el servicio SnailPay.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div style={{ border: '1px solid #ccc', padding: 20, marginTop: 16 }}>
      <h3>Recargar saldo con SnailPay</h3>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        <label>
          Monto:
          <input
            type="number"
            min={1}
            value={amount}
            onChange={(e) => setAmount(Number(e.target.value))}
          />
        </label>

        <label>
          Nombre completo:
          <input
            type="text"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
          />
        </label>

        <label>
          Número de tarjeta:
          <input
            type="text"
            value={cardNumber}
            onChange={(e) => setCardNumber(e.target.value)}
          />
        </label>

        <label>
          Fecha de vencimiento:
          <input
            type="text"
            value={expirationDate}
            onChange={(e) => setExpirationDate(e.target.value)}
          />
        </label>

        <label>
          CVV:
          <input
            type="text"
            value={cvv}
            onChange={(e) => setCvv(e.target.value)}
          />
        </label>

        <label>
          <input
            type="checkbox"
            checked={simulateSystemError}
            onChange={(e) => setSimulateSystemError(e.target.checked)}
          />
          Simular error del sistema
        </label>
      </div>

      {message && (
        <p style={{ color: isError ? 'crimson' : 'green', marginTop: 12 }}>
          {message}
        </p>
      )}

      <div style={{ display: 'flex', gap: 8, marginTop: 14 }}>
        <button type="button" onClick={handleCharge} disabled={submitting}>
          {submitting ? 'Procesando...' : 'Confirmar recarga'}
        </button>
        <button type="button" onClick={onClose}>
          Cerrar
        </button>
      </div>
    </div>
  );
}