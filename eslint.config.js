const google = require('eslint-config-google');
// ^ google's config is old/dead, need to drop 2 rules removed in eslint 9
//
// TODO @NJA: for eslint 11, port to @stylistic/eslint-plugin as all of google's rules will be gone
const {'valid-jsdoc': _validJsdoc, 'require-jsdoc': _requireJsdoc, ...googleRules} = google.rules;

module.exports = [
  {
    files: ['**/*.js'],
    languageOptions: {
      sourceType: 'commonjs',
      ecmaVersion: 'latest',
    },
    rules: {
      ...googleRules,
      'max-len': ['error', 120],
      'no-unused-vars': ['error', {varsIgnorePattern: '^_'}],
    },
  },
];
