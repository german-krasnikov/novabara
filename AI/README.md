# Maintaining the published site

This repository holds the built Novabara web app and its public documentation. GitHub Pages serves the root of `main` at <https://german-krasnikov.github.io/novabara/>. The Kotlin source is in a separate private repository, and the app has no server of its own.

## What to edit where

| Files | How to change them |
| --- | --- |
| [README.md](../README.md), `AI/README.md` (this file), [LICENSE](../LICENSE), [THIRD-PARTY-NOTICES.md](../THIRD-PARTY-NOTICES.md), [docs/index.html](../docs/index.html), [docs/guide.css](../docs/guide.css), [docs/distribution.html](../docs/distribution.html) and the files in [notices](../notices/) | Edit here. The release command keeps them. |
| Everything else, including the app files, privacy and support pages, icons, exam media and Rive files | Change in the source project. The next release overwrites or removes edits made here. |

The release check has a fixed list of documentation files. A new file, also under `docs/` or `AI/`, stops the next release. Before you add one, add it to `previousTreeRepoFiles` in `scripts/public-site-contract.ts` in the source project.

Run `git pull` before you edit, because each release adds a commit to `main`. When exam media, animations, runtime libraries or word lists change, update the [third-party notices](../THIRD-PARTY-NOTICES.md).

## README images

The branch `readme-assets` holds two files, `film.svg` and `how-it-works.svg`. The README loads them by absolute raw URL. They are not on `main`, because the release check would reject them. Never merge that branch into `main`.

Update them in a separate clone, so the `novabara` checkout used for releases stays on `main`:

```sh
git clone --single-branch --branch readme-assets https://github.com/german-krasnikov/novabara.git novabara-assets
cd novabara-assets
# Replace film.svg or how-it-works.svg. Keep the names.
git add film.svg how-it-works.svg
git commit -m "Update the README images"
git push origin readme-assets
```

The branch holds only the finished SVG files. The scripts that drew them are not published, so edit the SVG or redraw it. GitHub shows it as an image, so keep:

- no scripts or external files;
- CSS animations only, a complete first frame and a still picture under `prefers-reduced-motion`;
- `viewBox`, `<title>` and `<desc>`;
- text widths: words are pinned with `textLength`, so change it with the word.

The pictures repeat app facts: the first sentence chain and **Вспомнил** with `10 мин`. The film also shows **Цепочка завершена**. Open the file in a browser before you push.

GitHub caches raw files for five minutes. If a picture tells a different story, update its alt text and caption in [README.md](../README.md).

## File map

The last three rows are documentation that you edit here. Do not edit the other files: a release generates or copies them from the source project.

| Path | Role |
| --- | --- |
| [index.html](../index.html) | Page shell: `#root`, three style sheets and the loader |
| [composeApp.js](../composeApp.js) | Loader: picks the WebAssembly or the JavaScript bundle |
| `originWasmComposeApp.js` and the hashed `.wasm` file | Kotlin/Wasm build. The bundle names the `.wasm` file |
| `originJsComposeApp.js` | Kotlin/JS build. Its interface strings are readable, as `new Xx("key","text")` |
| `training.css`, `matrix-progress.css`, `exam.css` | Styles. The theme follows `data-theme` on `<html>` |
| `rive/rive-bridge.js` | Loads Rive on demand, plays and cancels effects |
| `rive/rive-effects.generated.js` | **Generated, do not edit.** Effect table, made from `dsl/effects/card-effects.core-data` in the source project |
| `rive/rive.js`, `rive/rive.wasm`, `rive/*.riv` | Third-party runtime and animations |
| `analytics.js` | Google tag, loaded after consent |
| `exam-audio/`, `exam-images/` | Exam recordings and illustrations |
| `web-privacy.html`, `android-privacy.html`, `ios-privacy.html`, `macos-privacy.html` | Privacy policies. `web-privacy.html` states what the web app sends |
| `ios-support.html`, `macos-support.html` | Support pages of the native apps |
| `favicon.png`, `apple-touch-icon.png` | Icons |
| `.nojekyll` | GitHub Pages serves the files as they are |
| `docs/` | Learner guide and local-run page |
| `README.md` | Project page on GitHub |
| `notices/`, `LICENSE`, `THIRD-PARTY-NOTICES.md` | License texts and notices |

## Run and check locally

You need Git and Python 3.

```sh
git clone https://github.com/german-krasnikov/novabara.git
cd novabara
python3 -m http.server 8000 --bind 127.0.0.1
```

Open <http://127.0.0.1:8000/> and stop the server with Ctrl+C. This repository has no build, tests or CI. Check from its root that the files named by the app exist:

```sh
python3 - <<'PY'
import os, re
names = set()
for f in ['index.html', 'composeApp.js', 'originWasmComposeApp.js', 'originJsComposeApp.js',
          'rive/rive-bridge.js', 'rive/rive-effects.generated.js']:
    names |= set(re.findall(r'''["']([\w./-]+\.(?:wasm|js|css|riv|mp3|png|jpg))["']''', open(f, encoding='utf-8').read()))
print(len(names), 'referenced files, missing:', sorted(n for n in names if not os.path.exists(n)) or 'none')
PY
```

After documentation edits, `git status --short` must list only files from the first row of [What to edit where](#what-to-edit-where).

## How the app runs

The web interface is Kotlin code that works with the browser DOM. It does not use Compose, despite the name `composeApp.js`. Keep the loader, both bundles, the `.wasm` file, styles, scripts and media from one build.

One card, from load to rating:

1. `index.html` loads `composeApp.js`. It validates a small probe module and adds `originWasmComposeApp.js`, or `originJsComposeApp.js` when the browser lacks the required WebAssembly features.
2. The bundle adds `rive/rive-bridge.js`. The bridge loads the effect table, the Rive runtime and `.riv` files when needed.
3. In **Цепочка предложений** (sentence chain) the learner chooses **Что скажешь? Дальше**, **Перейти к заданию**, **Показать ответ**, then **Повторить** or **Вспомнил**.
4. A Kotlin port of ts-fsrs schedules the rating, and the app writes it to `localStorage`.
5. The app sets an attribute on an overlay element, and the bridge plays the effect.
6. After a finished chain or review session, the app may ask to send statistics. On **Разрешить** it adds `analytics.js`.

Kotlin and the scripts share these names. A mismatch loses the effect or the statistics without an error:

- **Effects.** `data-rive-effect` on `#novabara-rive-overlay`, `data-rive-chain` on `#novabara-rive-chain`, `data-rive-prewarm` and `data-rive-dispose-all` on `<body>`.
- **Effects are off** in a hidden tab, with `data-motion="reduced"` or `data-animations="off"` on `<html>`, or with `?riveDisabled=1`. The bridge clears the overlays after 2600 ms and 3200 ms.
- **Statistics.** The app pushes `[command, json]` to `window.novabaraAnalytics`. The commands are `enable`, `disable` or an event name. `analytics.js` drains the earlier queue when it loads.
- **Statistics privacy.** `analytics.js` keeps only `utm_` query parameters and denies ad consent. `disable` stops sending and deletes the `_ga` cookies. The measurement ID is in the file, and a local copy sends to it too.
- **Exam audio** loads from `https://german-krasnikov.github.io/novabara/`, also in a local copy. A `<meta name="exam-audio-base-url">` tag overrides the address. Images load from the current site.

To add features, effects, exam content or statistics events, change the source project.

## Stored data

All learner data is in `localStorage`. The `polski-` prefix is historical: renaming a key loses the learner's data.

| Key | Holds |
| --- | --- |
| `polski-grammar-srs-kmp-preview-v1` | Live grammar progress of both courses, despite "preview" |
| `polski-grammar-srs-kmp-attempts-v1` | Attempt log |
| `polski-grammar-srs-v1`, `polski-grammar-srs-kmp-migrated-v1`, `polski-grammar-srs-kmp-legacy-backup-v1` | Migration from the older format |
| `polski-preferences-v1`, `polski-preferences-v1-backup` | Settings, including the statistics choice |
| `polski-explanation-method-v1` | Older explanation setting, migrated when no settings exist |
| `polski-vocabulary-pl-ru-v1`, `polski-vocabulary-pl-ru-v1-backup` | Selected words and their schedule, and the copy kept before a replacement. The course pair is part of the name |
| `polski-missions-pl-ru-v1` | Finished dialogues, per course pair |

Grammar progress, settings and the word list are tagged text that starts with `POLSKI-TEXT`. Dialogue results are JSON. Browsers scope this storage to the host, so other sites under `german-krasnikov.github.io` share it.

**Экспорт прогресса** saves grammar progress as `novabara-progress.txt`. The web app cannot import it. **Настройки** exports and imports settings. On **Слова**, **Экспорт словаря JSON** saves the word list as a `.txt` file despite the label, and the tab imports pasted text.

## Failure behaviour

| Case | What happens |
| --- | --- |
| Browser lacks the required WebAssembly features | The JavaScript bundle runs |
| Saved grammar progress is damaged | «Повреждён текстовый файл прогресса», or «Некорректный формат файла прогресса» if the value is not `POLSKI-TEXT`. The stored value is kept, with buttons to retry and to export it |
| Saved word list is damaged | «Словарь нужно восстановить». The stored value is kept, with a button to save the original |
| Saved settings are damaged | The app starts with defaults and does not overwrite the stored value |
| Browser refuses to store data | A message says that progress or settings were not saved |
| `rive/rive.js` does not load | Cards work without effects |
| Google's script is blocked | The app works |
| Blank page or silent recording | See [troubleshooting](https://german-krasnikov.github.io/novabara/docs/distribution.html#troubleshooting) |

## Publish a release

1. Commit and push documentation changes in this repository first. The release command rejects uncommitted files and does not push documentation commits.
2. Place this checkout beside the source checkout, in a directory named `novabara`. It must be on `main` and level with `origin/main`. The source checkout must also have no uncommitted changes.
3. Run `npm run site:publish` in the source checkout.

The command builds the site and checks every file against a manifest. It then replaces the app files here, creates one commit and pushes it to `main`. If nothing changed, it does not commit or push.

A release can make the public text stale. After one, check these in the app: the number of exams and their sections (**Экзамен**), word pairs (**Цепочка предложений**), skills (the **Прогресс** table) and dialogues (**Миссии**), for both courses. [README.md](../README.md) repeats them, [docs/index.html](../docs/index.html) describes the exams, and [THIRD-PARTY-NOTICES.md](../THIRD-PARTY-NOTICES.md) counts the exam recordings and pictures.

## Check the site

A local copy shows the files in this checkout. The release command builds and pushes in one step, so check the published site after each release. The links below open the published pages. For a local copy, use the same paths under `http://127.0.0.1:8000/`.

1. Open the [learner guide](https://german-krasnikov.github.io/novabara/docs/) and follow its link to the app.
2. Complete a Polish sentence chain. When the statistics question appears, open its privacy link, then choose **Нет, спасибо**. The question appears once per address, so use a private window. Choosing **Разрешить** sends real statistics, even from a local copy.
3. Open **Экзамен**. For each Polish exam, choose **Начать → Słuchanie → Zacznij** and press ▶. Check that the playback time advances. Recordings load from GitHub Pages, so a local check does not test new audio files.
4. Set **Настройки → Изучаемый язык** to **Английский** and check that English cards load. Then open **Экзамен → Начать → Listening → Start** and play the recording.
5. Open the [web](https://german-krasnikov.github.io/novabara/web-privacy.html), [Android](https://german-krasnikov.github.io/novabara/android-privacy.html), [iOS](https://german-krasnikov.github.io/novabara/ios-privacy.html) and [macOS](https://german-krasnikov.github.io/novabara/macos-privacy.html) privacy pages, and the [iOS](https://german-krasnikov.github.io/novabara/ios-support.html) and [macOS](https://german-krasnikov.github.io/novabara/macos-support.html) support pages.
6. On the published site, also open `/novabara/docs/distribution.html` directly.

## Known limits

- The web app has no progress import. The export is a backup only.
- Exam listening needs a network connection.
- The browser version sends no reminders.
- The exams use Novabara's own format. They are not official exams.
- There is no Kotlin source, test suite or CI in this repository.
