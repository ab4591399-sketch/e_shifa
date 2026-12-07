import React, { useEffect, useState } from 'react';
import { StatusBar } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import SplashScreen from './src/screens/Splash/SplashScreen';
import GettingStarted from './src/screens/GettingStarted/GettingStarted';
import RoleSelection from './src/screens/RoleSelection/RoleSelection';
import CreateProfile from './src/screens/CreateProfile/CreateProfile';
import LoginEmail from './src/screens/LoginEmail/LoginEmail';
import LoginPhone from './src/screens/LoginPhone/LoginPhone';
import AccountCreated from './src/screens/AccountCreated/AccountCreated';
import VerifyAccount from './src/screens/VerifyAccount/VerifyAccount';
import Dashboard from './src/screens/Dashboard/Dashboard';

export default function App() {
  const [screen, setScreen] = useState('splash');
  const [role, setRole] = useState('Patient');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [splashFinished, setSplashFinished] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setSplashFinished(true), 1200);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (splashFinished && screen === 'splash') {
      setScreen('gettingStarted');
    }
  }, [screen, splashFinished]);

  const startProfile = selectedRole => {
    setRole(selectedRole);
    setEmail('');
    setPhone('');
    setScreen('createProfile');
  };

  return (
    <SafeAreaProvider>
      <StatusBar barStyle="dark-content" />
      {screen === 'splash' && (
        <SplashScreen />
      )}
      {screen === 'gettingStarted' && (
        <GettingStarted onContinue={() => setScreen('roleSelection')} />
      )}
      {screen === 'roleSelection' && (
        <RoleSelection
          onBack={() => setScreen('gettingStarted')}
          onSelect={startProfile}
        />
      )}
      {screen === 'createProfile' && (
        <CreateProfile
          role={role}
          email={email}
          phone={phone}
          onChangeEmail={setEmail}
          onChangePhone={setPhone}
          onBack={() => setScreen('roleSelection')}
          onContinue={() => setScreen('accountCreated')}
          onSignIn={() => setScreen('loginEmail')}
        />
      )}
      {screen === 'loginEmail' && (
        <LoginEmail
          email={email}
          onChangeEmail={setEmail}
          onBack={() => setScreen('createProfile')}
          onContinue={() => setScreen('dashboard')}
          onLoginWithNumber={() => setScreen('loginPhone')}
        />
      )}
      {screen === 'loginPhone' && (
        <LoginPhone
          phone={phone}
          onChangePhone={setPhone}
          onBack={() => setScreen('loginEmail')}
          onContinue={() => setScreen('dashboard')}
        />
      )}
      {screen === 'accountCreated' && (
        <AccountCreated onContinue={() => setScreen('verifyAccount')} />
      )}
      {screen === 'verifyAccount' && (
        <VerifyAccount
          email={email}
          onBack={() => setScreen('accountCreated')}
        />
      )}
      {screen === 'dashboard' && (
        <Dashboard />
      )}
    </SafeAreaProvider>
  );
}
