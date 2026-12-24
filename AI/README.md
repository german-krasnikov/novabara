# Maintaining the published site

This repository holds the built Novabara web app and its public documentation. GitHub Pages serves the root of `main` at <https://german-krasnikov.github.io/novabara/>. The Kotlin source is in a separate private repository.

## What to edit where

| Files | How to change them |
| --- | --- |
| [README.md](../README.md), this file, [docs](../docs/), [LICENSE](../LICENSE), [notices](../notices/) and [THIRD-PARTY-NOTICES.md](../THIRD-PARTY-NOTICES.md) | Edit here. The release command keeps them as they are. |
| Everything else, including the app files, privacy and support pages, icons, exam media and Rive files | Change in the source project. The next release overwrites or removes edits made here. |

The release check has a fixed list of documentation files. Before you add a file here, add it to `previousTreeRepoFiles` in `scripts/public-site-contract.ts` in the source project. Otherwise the next release stops.

The web interface is native Kotlin code that works with the browser DOM. It does not use Compose, although the loader is still named [composeApp.js](../composeApp.js). The loader selects `originWasmComposeApp.js` or `originJsComposeApp.js`. Keep the loader, both bundles and the hashed `.wasm` file from the same build.

When exam media, animations or runtime libraries change, update the [third-party notices](../THIRD-PARTY-NOTICES.md).

## Publish a release

1. Commit and push documentation changes in this repository first. The release command rejects uncommitted files and does not push documentation commits.
2. Place this checkout beside the source checkout, in a directory named `novabara`. It must be on `main` and level with `origin/main`. The source checkout must also have no uncommitted changes.
3. Run `npm run site:publish` in the source checkout.

The command builds the site and checks every file against a manifest. It then replaces the app files here, creates one commit and pushes it to `main`. If nothing changed, it does not commit or push.

## Check the site

To check the files before a release, serve them with the [local guide](../docs/distribution.html). After a release, repeat these steps on the published site.

1. Open the [learner guide](../docs/index.html) and follow its link to the app.
2. Complete a Polish sentence chain. When the statistics question appears, open its privacy link, then choose **Нет, спасибо**. Choosing **Разрешить** sends real statistics, even from a local copy.
3. Open **Экзамен → Начать → Słuchanie → Zacznij** and press ▶ (**Odtwórz**). Check that the playback time advances. Recordings load from GitHub Pages even in a local copy, so a local check does not test new audio files.
4. Set **Настройки → Изучаемый язык** to **Английский**. Check that English cards load and the **Экзамен** tab is hidden.
5. Open the [web](../web-privacy.html), [Android](../android-privacy.html), [iOS](../ios-privacy.html) and [macOS](../macos-privacy.html) privacy pages, and the [iOS](../ios-support.html) and [macOS](../macos-support.html) support pages.
6. On the published site, also open `/novabara/docs/distribution.html` directly.
