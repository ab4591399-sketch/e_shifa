import React from 'react';
import ReactTestRenderer from 'react-test-renderer';
import { Text, TextInput } from 'react-native';
import App from '../App';

jest.mock('react-native-safe-area-context', () => {
  const ReactModule = require('react');
  const { View } = require('react-native');
  return {
    SafeAreaProvider: ({ children }) => <View>{children}</View>,
    SafeAreaView: ({ children, ...props }) => (
      <ReactModule.Fragment>
        <View {...props}>{children}</View>
      </ReactModule.Fragment>
    ),
  };
});

function pressAt(root, testID) {
  const button = root.findAll(
    node =>
      node.props.testID === testID &&
      typeof node.props.onPress === 'function',
  )[0];
  expect(button).toBeDefined();
  button.props.onPress();
}

function hasText(root, text) {
  return root
    .findAllByType(Text)
    .some(node => JSON.stringify(node.props.children).includes(text));
}

async function renderAfterSplash() {
  let renderer;
  await ReactTestRenderer.act(() => {
    renderer = ReactTestRenderer.create(<App />);
  });
  await ReactTestRenderer.act(() => jest.advanceTimersByTime(1200));
  return renderer;
}

test('shows a branded splash and opens getting started', async () => {
  jest.useFakeTimers();
  const renderer = await renderAfterSplash();
  expect(hasText(renderer.root, 'Get started')).toBe(true);
  jest.useRealTimers();
});

test(
  'follows role selection, profile, account success and verification',
  async () => {
    jest.useFakeTimers();
    const renderer = await renderAfterSplash();

    await ReactTestRenderer.act(() =>
      pressAt(renderer.root, 'get-started'),
    );
    expect(hasText(renderer.root, 'How will you use eShifa?')).toBe(true);

    await ReactTestRenderer.act(() => {
      renderer.root
        .findAll(
          item =>
            item.props.accessibilityLabel === 'Continue as Patient' &&
            typeof item.props.onPress === 'function',
        )[0]
        .props.onPress();
    });
    expect(hasText(renderer.root, 'Create your profile')).toBe(true);

    await ReactTestRenderer.act(() => {
      const fields = renderer.root.findAllByType(TextInput);
      fields[0].props.onChangeText('A Patient');
      fields[1].props.onChangeText('patient@example.com');
      fields[2].props.onChangeText('03001234567');
      fields[3].props.onChangeText('secure-password');
    });
    await ReactTestRenderer.act(() =>
      pressAt(renderer.root, 'auth-create-account'),
    );
    expect(hasText(renderer.root, 'Account created!')).toBe(true);

    await ReactTestRenderer.act(() =>
      pressAt(renderer.root, 'auth-verify-your-account'),
    );
    expect(hasText(renderer.root, 'Verify your account')).toBe(true);

    jest.useRealTimers();
  },
  30000,
);

test('profile sign-in opens email and phone login options', async () => {
  jest.useFakeTimers();
  const renderer = await renderAfterSplash();
  await ReactTestRenderer.act(() =>
    pressAt(renderer.root, 'get-started'),
  );
  await ReactTestRenderer.act(() => {
    renderer.root
      .findAll(
        item =>
          item.props.accessibilityLabel === 'Continue as Doctor' &&
          typeof item.props.onPress === 'function',
      )[0]
      .props.onPress();
  });
  await ReactTestRenderer.act(() =>
    pressAt(renderer.root, 'sign-in'),
  );
  expect(hasText(renderer.root, 'Login with Email')).toBe(true);
  await ReactTestRenderer.act(() =>
    pressAt(renderer.root, 'login-with-number'),
  );
  expect(hasText(renderer.root, 'Login with Number')).toBe(true);
  await ReactTestRenderer.act(() => {
    renderer.root.findByType(TextInput).props.onChangeText('03001234567');
  });
  await ReactTestRenderer.act(() => pressAt(renderer.root, 'auth-continue'));
  expect(hasText(renderer.root, 'Welcome to eShifa')).toBe(true);
  jest.useRealTimers();
});

test('email login continues to the dummy dashboard', async () => {
  jest.useFakeTimers();
  const renderer = await renderAfterSplash();
  await ReactTestRenderer.act(() => pressAt(renderer.root, 'get-started'));
  await ReactTestRenderer.act(() => {
    renderer.root
      .findAll(
        item =>
          item.props.accessibilityLabel === 'Continue as Patient' &&
          typeof item.props.onPress === 'function',
      )[0]
      .props.onPress();
  });
  await ReactTestRenderer.act(() => pressAt(renderer.root, 'sign-in'));
  await ReactTestRenderer.act(() => {
    const fields = renderer.root.findAllByType(TextInput);
    fields[0].props.onChangeText('patient@example.com');
    fields[1].props.onChangeText('secure-password');
  });
  await ReactTestRenderer.act(() =>
    pressAt(renderer.root, 'auth-continue'),
  );
  expect(hasText(renderer.root, 'Your dashboard preview')).toBe(true);
  jest.useRealTimers();
});
