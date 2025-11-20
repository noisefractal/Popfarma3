module.exports = {
  preset: "jest-expo",
  testEnvironment: "node",
  rootDir: "./",

  moduleNameMapper: {
    "\\.(png|jpg|jpeg|gif|svg)$": "<rootDir>/__mocks__/fileMock.js",
    prettier: "<rootDir>/__mocks__/prettier.js",
  },

  transformIgnorePatterns: [
    "node_modules/(?!react-native|@react-native|expo|expo-status-bar|@expo|react-native-gesture-handler|react-native-reanimated)",
  ],
};
