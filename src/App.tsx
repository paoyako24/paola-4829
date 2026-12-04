// client/src/App.tsx
import { useState } from 'react';
import { AuthView } from './components/AuthView';
import { Dashboard } from './components/Dashboard';
import {
  getActiveUser,
  logoutUser,
  type UserProfile,
} from './storage/authStorage';

export function App() {
  const [activeUser, setActiveUser] = useState<UserProfile | null>(() =>
    getActiveUser()
  );

  const handleLogout = () => {
    logoutUser();
    setActiveUser(null);
  };

  const handleBalanceUpdated = (newBalance: number) => {
    if (!activeUser) return;
    setActiveUser({ ...activeUser, balance: newBalance });
  };

  if (!activeUser) {
    return <AuthView onAuthSuccess={(user) => setActiveUser(user)} />;
  }

  return (
    <Dashboard
      user={activeUser}
      onBalanceUpdated={handleBalanceUpdated}
      onLogout={handleLogout}
    />
  );
}

export default App;