module.exports = {
  extends: ['next', 'next/core-web-vitals'],
  ignorePatterns: ['node_modules', 'dist'],
  parserOptions: {
    babelOptions: {
      presets: [require.resolve('next/babel')], // Parsing error: Cannot find module 'next/babel'の解決
    },
  },
  rules: {
    'react-hooks/exhaustive-deps': 'off',
  },
}
