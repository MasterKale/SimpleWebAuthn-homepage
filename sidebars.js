module.exports = {
  docsSidebar: {
    SimpleWebAuthn: [
      'simplewebauthn/intro',
      'simplewebauthn/philosophy',
    ],
    Packages: [
      'packages/browser',
      'packages/server',
    ],
    'Advanced Guides': [
      'advanced/passkeys',
      'advanced/example-project',
      'advanced/fido-conformance',
      'advanced/supported-devices',
      'advanced/browser-quirks',
      {
        type: 'category',
        label: '@simplewebauthn/browser',
        description: 'Advanced functionality specific to @simplewebauthn/browser',
        items: [
          'advanced/browser/options-overrides',
        ],
      },
      {
        type: 'category',
        label: '@simplewebauthn/server',
        description: 'Advanced functionality specific to @simplewebauthn/server',
        items: [
          'advanced/server/cross-origin-support',
          'advanced/server/custom-challenges',
          'advanced/server/custom-user-ids',
          'advanced/server/metadata-service',
          'advanced/server/pqc-ml-dsa-support',
          'advanced/server/secure-payment-confirmation',
          'advanced/server/settings-service',
        ],
      },
      {
        type: 'category',
        label: 'Danger Zone',
        description: 'Uses of WebAuthn that come with major caveats',
        collapsed: true,
        items: [
          'advanced/prf',
        ],
      }
    ],
  },
};
