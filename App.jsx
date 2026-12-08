import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { BackHandler, StatusBar, StyleSheet, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { digitsOnly } from './src/shared/validation';
import routes, { overlayRoutes } from './src/navigation/routes';
import devRoute from './src/navigation/devRoute';

// Common
import SplashScreen from './src/screens/Splash/SplashScreen';
import GettingStarted from './src/screens/GettingStarted/GettingStarted';
import RoleSelection from './src/screens/RoleSelection/RoleSelection';
import VerifyAccount from './src/screens/VerifyAccount/VerifyAccount';
import AccountCreated from './src/screens/AccountCreated/AccountCreated';

// Patient auth
import CreateProfile from './src/screens/CreateProfile/CreateProfile';
import LoginPhone from './src/screens/LoginPhone/LoginPhone';
import LoginEmail from './src/screens/LoginEmail/LoginEmail';

// Doctor auth
import DoctorLoginPhone from './src/screens/DoctorLoginPhone/DoctorLoginPhone';
import DoctorLoginEmail from './src/screens/DoctorLoginEmail/DoctorLoginEmail';
import DoctorSignUp from './src/screens/DoctorSignUp/DoctorSignUp';
import DoctorLicenseVerification from './src/screens/DoctorLicenseVerification/DoctorLicenseVerification';
import DoctorAvailability from './src/screens/DoctorAvailability/DoctorAvailability';

// "03041234567" -> "+92 304 1234567"
const formatPhone = phone => {
  const digits = digitsOnly(phone).replace(/^(92|0)/, '');
  return `+92 ${digits.slice(0, 3)} ${digits.slice(3)}`.trim();
};

const homeFor = role => (role === 'Doctor' ? 'doctorHome' : 'home');
const route = (name, params) => ({ name, params });

export default function App() {
  const [stack, setStack] = useState([route('splash')]);
  const [mode, setMode] = useState('signup'); // 'signup' | 'login'
  const [role, setRole] = useState('Patient');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [verification, setVerification] = useState(null);

  const current = stack[stack.length - 1];
  const screen = current.name;

  const navigate = useCallback(
    (name, params) => setStack(s => [...s, route(name, params)]),
    [],
  );
  const replace = useCallback(
    (name, params) => setStack(s => [...s.slice(0, -1), route(name, params)]),
    [],
  );
  const reset = useCallback(
    (name, params) => setStack([route(name, params)]),
    [],
  );
  const goBack = useCallback(() => {
    if (stack.length <= 1) {
      return false;
    }
    setStack(s => s.slice(0, -1));
    return true;
  }, [stack.length]);

  useEffect(() => {
    if (__DEV__ && devRoute) {
      setRole(devRoute.role ?? 'Patient');
      setStack([
        ...(devRoute.under ? [route(devRoute.under)] : []),
        route(devRoute.name, devRoute.params),
      ]);
      return undefined;
    }
    const timer = setTimeout(() => reset('gettingStarted'), 1200);
    return () => clearTimeout(timer);
  }, [reset]);

  useEffect(() => {
    const subscription = BackHandler.addEventListener(
      'hardwareBackPress',
      goBack,
    );
    return () => subscription.remove();
  }, [goBack]);

  const goHome = useCallback(() => reset(homeFor(role)), [reset, role]);

  const navigation = useMemo(
    () => ({
      role,
      navigate,
      replace,
      reset,
      goBack,
      openSidebar: () =>
        navigate(role === 'Doctor' ? 'doctorSidebar' : 'sidebar'),
      logout: () => reset('gettingStarted'),
    }),
    [role, navigate, replace, reset, goBack],
  );

  const startRoleSelection = nextMode => {
    setMode(nextMode);
    navigate('roleSelection');
  };

  const selectRole = selectedRole => {
    setRole(selectedRole);
    const doctor = selectedRole === 'Doctor';
    if (mode === 'signup') {
      navigate(doctor ? 'doctorSignUp' : 'createProfile');
    } else {
      navigate(doctor ? 'doctorLoginPhone' : 'loginPhone');
    }
  };

  const verify = ({ channel, next }) => {
    setVerification({
      channel,
      next,
      contact: channel === 'email' ? email.trim() : formatPhone(phone),
    });
    navigate('verifyAccount');
  };

  const finishVerification = () => {
    if (verification?.next === 'home') {
      goHome();
    } else {
      navigate(verification?.next ?? 'accountCreated');
    }
  };

  const contactProps = {
    email,
    phone,
    onChangeEmail: setEmail,
    onChangePhone: setPhone,
  };

  const MainScreen = routes[screen];
  // Sidebar / logout dialog are drawn over the last regular screen, dimmed.
  const isOverlay = overlayRoutes.has(screen);
  const underIndex = isOverlay
    ? stack.findLastIndex(
        entry => !overlayRoutes.has(entry.name) && routes[entry.name],
      )
    : -1;
  const under = underIndex >= 0 ? stack[underIndex] : null;
  const UnderScreen = under ? routes[under.name] : null;

  return (
    <SafeAreaProvider>
      <StatusBar
        barStyle="dark-content"
        backgroundColor="transparent"
        translucent
      />

      {screen === 'splash' && <SplashScreen />}

      {screen === 'gettingStarted' && (
        <GettingStarted
          onGetStarted={() => startRoleSelection('signup')}
          onSignIn={() => startRoleSelection('login')}
        />
      )}

      {screen === 'roleSelection' && <RoleSelection onSelect={selectRole} />}

      {/* ---------- Patient auth ---------- */}
      {screen === 'createProfile' && (
        <CreateProfile
          {...contactProps}
          onBack={goBack}
          onContinue={() =>
            verify({ channel: 'phone', next: 'accountCreated' })
          }
          onSignIn={() => replace('loginPhone')}
        />
      )}
      {screen === 'loginPhone' && (
        <LoginPhone
          onSignUp={() => {
            setMode('signup');
            replace('createProfile');
          }}
          phone={phone}
          onChangePhone={setPhone}
          onBack={goBack}
          onContinue={goHome}
          onLoginWithEmail={() => replace('loginEmail')}
        />
      )}
      {screen === 'loginEmail' && (
        <LoginEmail
          onSignUp={() => {
            setMode('signup');
            replace('createProfile');
          }}
          email={email}
          onChangeEmail={setEmail}
          onBack={goBack}
          onContinue={goHome}
          onLoginWithPhone={() => replace('loginPhone')}
        />
      )}

      {/* ---------- Doctor auth ---------- */}
      {screen === 'doctorLoginPhone' && (
        <DoctorLoginPhone
          onSignUp={() => {
            setMode('signup');
            replace('doctorSignUp');
          }}
          phone={phone}
          onChangePhone={setPhone}
          onBack={goBack}
          onContinue={() => verify({ channel: 'phone', next: 'home' })}
          onLoginWithEmail={() => replace('doctorLoginEmail')}
        />
      )}
      {screen === 'doctorLoginEmail' && (
        <DoctorLoginEmail
          onSignUp={() => {
            setMode('signup');
            replace('doctorSignUp');
          }}
          email={email}
          onChangeEmail={setEmail}
          onBack={goBack}
          onContinue={() => verify({ channel: 'email', next: 'home' })}
          onLoginWithPhone={() => replace('doctorLoginPhone')}
        />
      )}
      {screen === 'doctorSignUp' && (
        <DoctorSignUp
          {...contactProps}
          onBack={goBack}
          onContinue={() => verify({ channel: 'phone', next: 'doctorLicense' })}
          onSignIn={() => replace('doctorLoginPhone')}
        />
      )}
      {screen === 'doctorLicense' && (
        <DoctorLicenseVerification
          onBack={goBack}
          onContinue={() => navigate('doctorAvailability')}
        />
      )}
      {screen === 'doctorAvailability' && (
        <DoctorAvailability
          onBack={goBack}
          onComplete={() => navigate('accountCreated')}
        />
      )}

      {/* ---------- Shared auth ---------- */}
      {screen === 'verifyAccount' && (verification || __DEV__) && (
        <VerifyAccount
          contact={verification?.contact ?? '+92 300 1234567'}
          channel={verification?.channel ?? 'phone'}
          onBack={goBack}
          onVerify={finishVerification}
        />
      )}
      {screen === 'accountCreated' && <AccountCreated onContinue={goHome} />}

      {/* ---------- Main app (home, sidebar, settings, doctor tabs…) ---------- */}
      {UnderScreen && (
        <View style={StyleSheet.absoluteFill} pointerEvents="none">
          <UnderScreen
            key={underIndex}
            navigation={navigation}
            params={under.params}
          />
        </View>
      )}
      {MainScreen && (
        <View style={isOverlay ? StyleSheet.absoluteFill : styles.fill}>
          <MainScreen
            key={stack.length}
            navigation={navigation}
            params={current.params}
          />
        </View>
      )}
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
});
