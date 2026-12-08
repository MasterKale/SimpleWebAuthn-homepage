---
title: Override Options
---

:::caution
**The following functionality is opt-in and is not required for typical use!** SimpleWebAuthn remains focused on simplifying working with the WebAuthn API, and the functionality covered in [Packages &gt; @simplewebauthn/browser](packages/browser.mdx) will serve the majority of developers' use cases.
:::

## Introduction

SimpleWebAuthn tracks features that are officially added to the WebAuthn specification. Sometimes, though, OS and browser vendors will release an early version of a new WebAuthn feature that they are simultaneously collaborating on with other members of the [W3C Web Authentication Working Group](https://github.com/w3c/webauthn/) to officially add it to WebAuthn. Relying parties using SimpleWebAuthn may then wish to use such features, even though SimpleWebAuthn hasn't added support because the feature isn't officially in the WebAuthn specification.

The good news is that escape hatches exist in both `startRegistration()` and `startAuthentication()` to support these early adopter Relying Parties.

## Registration

The `overrideCreateOptions()` argument is a callback that can be passed to `startRegistration()` to intercept and modify the options that this method is just about to pass into `navigator.credentials.create()`:

```ts
import { startRegistration } from '@simplewebauthn/browser';

const optionsJSON = await getRegOptionsFromServer();
const authResponse = await startRegistration({
  optionsJSON,
  overrideCreateOptions: (opts) => {
    // @ts-ignore: Adding support for some new registration feature
    opts.mediation = 'overwhelmingly-aggressive',
    return opts;
  },
});
```

`opts` will be the full [Credential Management `CredentialsContainer.create()` method](https://developer.mozilla.org/en-US/docs/Web/API/CredentialsContainer/create) options object, within which the WebAuthn-specific `publicKey` property will reside. Additional Credential Management-specific values can be added to these options as needed and returned back to `startRegistration()` to then attempt the WebAuthn call.

## Authentication

The `overrideGetOptions()` argument is a callback that can be passed to `startAuthentication()` to intercept and modify the options that this method is just about to pass into `navigator.credentials.get()`:

```ts
import { startAuthentication } from '@simplewebauthn/browser';

const optionsJSON = await getAuthOptionsFromServer();
const authResponse = await startAuthentication({
  optionsJSON,
  overrideGetOptions: (opts) => {
    // @ts-ignore: Adding support for Chrome's Immediate UI mode feature
    opts.uiMode = 'immediate';
    opts.publicKey!.allowCredentials = [];
    return opts;
  },
});
```

`opts` will be the full [Credential Management `CredentialsContainer.get()` method](https://developer.mozilla.org/en-US/docs/Web/API/CredentialsContainer/get) options object, within which the WebAuthn-specific `publicKey` property will reside. Additional Credential Management-specific values can be added to these options as needed and returned back to `startAuthentication()` to then attempt the WebAuthn call.
