module.exports = {
  forbidden: [
    {
      name: 'pas-de-cycle',
      severity: 'error',
      from: {},
      to: { circular: true },
    },
    {
      name: 'lib-sans-showcase',
      comment: 'La bibliothèque publiée ne dépend jamais de la showcase.',
      severity: 'error',
      from: { path: '^projects/design-system/' },
      to: { path: '^projects/showcase/' },
    },
  ],
  options: {
    doNotFollow: { path: 'node_modules' },
    tsConfig: { fileName: 'tsconfig.json' },
  },
};
