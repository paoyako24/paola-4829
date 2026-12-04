// client/src/components/Dashboard.tsx
import { useState } from 'react';
import { betsDonutData, snailWinsBarData } from '../data/mockRaceData';
import type { UserProfile } from '../storage/authStorage';
import { SnailPayModal } from './SnailPayModal';

interface DashboardProps {
  user: UserProfile;
  onBalanceUpdated: (newBalance: number) => void;
  onLogout: () => void;
}

export function Dashboard({ user, onBalanceUpdated, onLogout }: DashboardProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const totalBets = betsDonutData.reduce((acc, item) => acc + item.value, 0);
  const wonBets = betsDonutData.find((i) => i.label === 'Ganadas')?.value ?? 0;
  const wonPercentage = totalBets > 0 ? Math.round((wonBets / totalBets) * 100) : 0;

  return (
    <div style={{ maxWidth: 820, margin: '32px auto', padding: 20 }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h2>Hola, {user.fullName}</h2>
          <p>
            Saldo actual: <strong>${user.balance.toFixed(2)}</strong>
          </p>
        </div>

        <div style={{ display: 'flex', gap: 8 }}>
          <button type="button" onClick={() => setIsModalOpen(true)}>
            Cargar saldo (SnailPay)
          </button>
          <button type="button" onClick={onLogout}>
            Cerrar sesión
          </button>
        </div>
      </header>

      {isModalOpen && (
        <SnailPayModal
          user={user}
          onClose={() => setIsModalOpen(false)}
          onBalanceUpdated={onBalanceUpdated}
        />
      )}

      <section style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24, marginTop: 28 }}>
        <div style={{ border: '1px solid #ddd', padding: 16 }}>
          <h3>Apuestas Ganadas vs Perdidas (Donut)</h3>
          <div
            style={{
              width: 150,
              height: 150,
              borderRadius: '50%',
              margin: '16px auto',
              background: `conic-gradient(#2e7d32 0% ${wonPercentage}%, #c62828 ${wonPercentage}% 100%)`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <div
              style={{
                width: 85,
                height: 85,
                borderRadius: '50%',
                background: '#fff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 'bold',
              }}
            >
              {wonPercentage}% Ganadas
            </div>
          </div>
          <ul>
            {betsDonutData.map((item) => (
              <li key={item.label}>
                {item.label}: {item.value}
              </li>
            ))}
          </ul>
        </div>

        <div style={{ border: '1px solid #ddd', padding: 16 }}>
          <h3>Victorias por Caracol (6 Carreras)</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 16 }}>
            {snailWinsBarData.map((item) => (
              <div key={item.snail}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14 }}>
                  <span>{item.snail}</span>
                  <span>{item.wins} victorias</span>
                </div>
                <div style={{ background: '#eee', height: 14, width: '100%' }}>
                  <div
                    style={{
                      background: '#1976d2',
                      height: '100%',
                      width: `${(item.wins / 6) * 100}%`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}