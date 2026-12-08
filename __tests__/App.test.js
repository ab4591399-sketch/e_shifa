import React from 'react';
import ReactTestRenderer from 'react-test-renderer';
import { Alert, Text, TextInput } from 'react-native';
import App from '../App';
import routes from '../src/navigation/routes';

jest.mock('react-native-safe-area-context', () =>
  require('react-native-safe-area-context/jest/mock').default,
);

jest.mock('react-native-svg', () => {
  const ReactModule = require('react');
  const { View } = require('react-native');
  const Mock = props => ReactModule.createElement(View, props);
  return {
    __esModule: true,
    default: Mock,
    Svg: Mock,
    Defs: Mock,
    LinearGradient: Mock,
    RadialGradient: Mock,
    Stop: Mock,
    Rect: Mock,
    Path: Mock,
    Circle: Mock,
    G: Mock,
  };
});

jest.setTimeout(30000);

let alertSpy;

beforeEach(() => {
  jest.useFakeTimers();
  // Pick the second option of any chooser alert (e.g. Gender -> Female).
  alertSpy = jest.spyOn(Alert, 'alert').mockImplementation((_t, _m, buttons) => {
    buttons?.[1]?.onPress?.();
  });
});

afterEach(() => {
  alertSpy.mockRestore();
  jest.useRealTimers();
});

const press = async (root, testID) => {
  const target = root.findAll(
    node => node.props.testID === testID && typeof node.props.onPress === 'function',
  )[0];
  expect(target).toBeDefined();
  await ReactTestRenderer.act(() => target.props.onPress());
};

const type = async (root, label, value) => {
  const input = root.findAll(
    node => node.type === TextInput && node.props.accessibilityLabel === label,
  )[0];
  expect(input).toBeDefined();
  await ReactTestRenderer.act(() => input.props.onChangeText(value));
};

const tap = async (root, label) => {
  const target = root.findAll(
    node =>
      node.props.accessibilityLabel === label &&
      typeof node.props.onPress === 'function',
  )[0];
  expect(target).toBeDefined();
  await ReactTestRenderer.act(() => target.props.onPress());
};

const hasText = (root, text) =>
  root
    .findAllByType(Text)
    .some(node => [].concat(node.props.children).join('').includes(text));

async function renderAfterSplash() {
  let renderer;
  await ReactTestRenderer.act(() => {
    renderer = ReactTestRenderer.create(<App />);
  });
  await ReactTestRenderer.act(() => jest.advanceTimersByTime(1200));
  return renderer;
}

async function enterOtp(root) {
  await ReactTestRenderer.act(() =>
    root.findByProps({ testID: 'otp-input' }).props.onChangeText('123456'),
  );
  await press(root, 'verify-continue');
}

test('splash opens the welcome screen', async () => {
  const { root } = await renderAfterSplash();
  expect(hasText(root, 'Care Beyond\nBoundaries')).toBe(true);
  expect(hasText(root, 'Get Started')).toBe(true);
});

test('patient sign up: profile -> OTP -> account created -> dashboard', async () => {
  const { root } = await renderAfterSplash();
  await press(root, 'get-started');
  expect(hasText(root, 'Join Us as a Patient')).toBe(true);

  await press(root, 'role-patient');
  expect(hasText(root, 'Create Your Profile')).toBe(true);

  await type(root, 'Full Name', 'Jack Henry');
  await type(root, 'Email Address', 'jack@example.com');
  await type(root, 'Password', 'MedSecure2024!');
  await type(root, 'Confirm Password', 'MedSecure2024!');
  await type(root, 'Mobile Number', '03041234567');
  await tap(root, 'Date of Birth');
  const day = root.findAll(
    node =>
      /^\d+ \w+ \d{4}$/.test(node.props.accessibilityLabel ?? '') &&
      typeof node.props.onPress === 'function' &&
      !node.props.disabled,
  )[0];
  expect(day).toBeDefined();
  await ReactTestRenderer.act(() => day.props.onPress());
  await press(root, 'calendar-done');
  await tap(root, 'Gender');
  await tap(root, 'Male');
  await press(root, 'terms-checkbox');
  await press(root, 'auth-create-account');

  expect(hasText(root, 'Verify Your Account')).toBe(true);
  expect(hasText(root, '+92 304 1234567')).toBe(true);
  await enterOtp(root);

  expect(hasText(root, 'Account Created')).toBe(true);
  await press(root, 'go-to-dashboard');
  expect(hasText(root, 'Hello, Hina')).toBe(true);
});

test('patient login switches between phone and email', async () => {
  const { root } = await renderAfterSplash();
  await press(root, 'already-have-account');
  await press(root, 'role-patient');
  expect(hasText(root, 'Enter Your Phone Number')).toBe(true);

  await press(root, 'login-with-email');
  expect(hasText(root, 'Access Your Health Records')).toBe(true);
  await type(root, 'Email', 'jack@example.com');
  await type(root, 'Password', 'secret-password');
  await press(root, 'auth-continue');
  expect(hasText(root, 'Hello, Hina')).toBe(true);

  // Sidebar opens as an overlay over home, and logout returns to welcome.
  await press(root, 'open-menu');
  expect(hasText(root, 'Hello, Hina')).toBe(true);
  await tap(root, 'Logout');
  await press(root, 'logout-confirm');
  expect(hasText(root, 'Get Started')).toBe(true);
});

test('doctor sign up: details -> OTP -> license -> availability -> done', async () => {
  const { root } = await renderAfterSplash();
  await press(root, 'get-started');
  await press(root, 'role-doctor');
  expect(hasText(root, 'Join eShifa as a Doctor')).toBe(true);

  await type(root, 'Full Name', 'Dr. Ali Ahmed');
  await type(root, 'Email Address', 'ali.janjua@eshifa.pk');
  await type(root, 'Phone Number', '3001234567');
  await type(root, 'Password', 'SecurePass123');
  await type(root, 'Confirm Password', 'SecurePass123');
  await press(root, 'doctor-terms-checkbox');
  await press(root, 'doctor-signup-continue');

  expect(hasText(root, 'Verify Your Account')).toBe(true);
  await enterOtp(root);

  expect(hasText(root, 'Medical Credentials')).toBe(true);
  await type(root, 'Qualifications', 'MBBS, FCPS');
  await type(root, 'PMDC License Number', 'PMDC-184920-P');
  await tap(root, 'Upload National ID Card');
  await type(root, 'Tele-visit fee', '2500');
  await press(root, 'license-continue');

  expect(hasText(root, 'Set Your Availability')).toBe(true);
  await press(root, 'complete-registration');
  expect(hasText(root, 'Account Created')).toBe(true);
});

test('doctor login goes through OTP to the dashboard', async () => {
  const { root } = await renderAfterSplash();
  await press(root, 'already-have-account');
  await press(root, 'role-doctor');
  expect(hasText(root, 'Enter Your Phone Number')).toBe(true);

  await type(root, 'Phone Number', '3001234567');
  await press(root, 'auth-continue');
  expect(hasText(root, 'Verify Your Account')).toBe(true);
  await enterOtp(root);
  expect(hasText(root, 'Dr. Ayesha Malik')).toBe(true);

  await press(root, 'tab-chat');
  await press(root, 'open-chat');
  expect(hasText(root, 'Jack Henry')).toBe(true);
});

test('patient booking: search -> doctor -> date -> payment', async () => {
  const { root } = await renderAfterSplash();
  await press(root, 'already-have-account');
  await press(root, 'role-patient');
  await press(root, 'login-with-email');
  await type(root, 'Email', 'jack@example.com');
  await type(root, 'Password', 'secret-password');
  await press(root, 'auth-continue');

  await press(root, 'home-search');
  const book = root.findAll(
    node => /^Book appointment/.test(node.props.accessibilityLabel ?? '') &&
      typeof node.props.onPress === 'function',
  )[0];
  expect(book).toBeDefined();
  await ReactTestRenderer.act(() => book.props.onPress());
  await tap(root, '03:00 PM');
  await press(root, 'book-appointment-next');
  expect(root.findAll(n => n.props.testID === 'proceed-to-payment').length).toBeGreaterThan(0);
});

describe('every main-app screen renders', () => {
  const navigation = {
    role: 'Patient',
    navigate: jest.fn(),
    replace: jest.fn(),
    reset: jest.fn(),
    goBack: jest.fn(),
    openSidebar: jest.fn(),
    logout: jest.fn(),
  };
  test.each(Object.keys(routes))('%s', async name => {
    const Screen = routes[name];
    let renderer;
    await ReactTestRenderer.act(() => {
      renderer = ReactTestRenderer.create(<Screen navigation={navigation} />);
    });
    expect(renderer.toJSON()).toBeTruthy();
    await ReactTestRenderer.act(() => renderer.unmount());
  });
});
