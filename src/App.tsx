import { useState } from 'react';
import { SplashScreen } from './components/SplashScreen';
import { Login } from './components/Login';
import { Register } from './components/Register';
import { MainApp } from './components/MainApp';

interface User {
  name: string;
  email: string;
  password: string;
}

export default function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showRegister, setShowRegister] = useState(false);
  const [userName, setUserName] = useState('');
  const [users, setUsers] = useState<User[]>([]);

  const handleRegister = (userData: User) => {
    // Cek apakah email sudah terdaftar
    const existingUser = users.find(user => user.email === userData.email);
    if (existingUser) {
      alert('Email sudah terdaftar! Silakan gunakan email lain.');
      return;
    }

    // Simpan user baru
    setUsers([...users, userData]);
    alert('Akun berhasil dibuat! Silakan login.');
    setShowRegister(false);
  };

  const handleLogin = (email: string, password: string) => {
    // Cek kredensial
    const user = users.find(u => u.email === email && u.password === password);
    
    if (user) {
      setUserName(user.name);
      setIsLoggedIn(true);
    } else {
      alert('Email atau password salah!');
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUserName('');
  };

  if (showSplash) {
    return <SplashScreen onComplete={() => setShowSplash(false)} />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50">
      {isLoggedIn ? (
        <MainApp userName={userName} onLogout={handleLogout} />
      ) : showRegister ? (
        <Register 
          onRegister={handleRegister}
          onBackToLogin={() => setShowRegister(false)}
        />
      ) : (
        <Login 
          onLogin={handleLogin}
          onShowRegister={() => setShowRegister(true)}
        />
      )}
    </div>
  );
}