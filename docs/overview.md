# The model

- An **app** is an extension of work. It is described by a `manifest.json` and shipped as a `.workext` package.
- A **repository** is a static `repository.json` plus the packages it lists. It can be a GitHub repository served
  through Pages or Releases, or any web server. There is no server software to run.
- The **marketplace** is the page in work's administration that reads the repositories an instance knows and
  installs apps from them. **Apps** is the page of what is installed.

## Where an instance gets apps

| Source              | How it gets there                               | Shown as                              |
| ------------------- | ----------------------------------------------- | ------------------------------------- |
| Official repository | Built into work, can be switched off            | "Official"                            |
| Community repository| An administrator adds its URL                   | "Community, not reviewed by EversIT"  |
| A file              | An administrator uploads a `.workext`           | "Local file"                          |

Anybody can run a community repository by following **work-marketplace-example**. Nobody has to ask.

## What keeps this safe

A community app is **not reviewed**, so the instance, not the source, enforces the limits. The same rules hold for
every source, the official one included:

1. An app can do only what its **scopes** allow, and an administrator approves them in plain words before install
   and again whenever an update asks for more.
2. App pages run in a **sandboxed frame** without access to work's session; they reach work through a bridge that
   checks the scopes. Server code runs elsewhere (HTTP apps) or in a **WASM sandbox** with CPU, memory and time
   limits (WASM apps).
3. Every package is **signed**, and the signature is checked against a key the administrator confirmed when adding
   the repository (the official repository's key is meant to ship with work; it does not yet, because that repository does not exist yet).
4. A repository can **revoke** a package by hash; an instance stops a revoked app that came from that repository the next time it reads the index. A repository cannot revoke what was installed from another source. (A shared blocklist from the official repository that also covers community packages is planned, not built.)
5. Updates of community apps are never installed without confirmation.

A signature says who published a package, not that it is harmless. Point 1 and 2 are what protect the instance.
