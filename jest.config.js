const reactNativePreset = require('@react-native/jest-preset');

module.exports = {
  ...reactNativePreset,
  transform: {
    '^.+\\.(js|jsx|ts|tsx)$': 'babel-jest',
    ...reactNativePreset.transform,
  },
  moduleNameMapper: {
    ...reactNativePreset.moduleNameMapper,
    '\\.svg$': '<rootDir>/__mocks__/svgMock.js',
  },
};
