# Maintaining the published trainer

This repository is the web distribution. Its entry point is [index.html](../index.html), and [composeApp.js](../composeApp.js) selects the generated JavaScript or WebAssembly application for the browser. The authored English learner and distribution guides live in [docs](../docs/). The trainer's Russian UI labels and Polish or English exercise text are part of the learning material. Quote the actual labels in instructions so learners can find the controls.

## Choose the source for a change

- Edit the HTML guides directly for learner instructions and local hosting guidance.
- For a change to the trainer, regenerate the distribution from the Compose source project. Deploy the loader, bundles, Wasm modules and their referenced assets together. Keep the root app entry point, `.nojekyll`, and the separate documentation route.
- When replacing audio, images or animations, check their attribution against the [third-party notices](../THIRD-PARTY-NOTICES.md). An application build does not change the license on media it includes.

## Verify the distribution

Serve the checkout over HTTP using the [local distribution guide](../docs/distribution.html). Start from the [learner guide](../docs/index.html), open the trainer, complete a Polish sentence card and play a B1 recording under **Экзамен → Начать → Słuchanie → Zacznij → Odtwórz**. Then switch to English and check that English cards load and the exam tab is hidden. A successful audio check includes advancing playback time. Some recordings are fetched from GitHub Pages even on a local run.

After a deployment, repeat the navigation under the real `/biome-lingua/` prefix and open `/biome-lingua/docs/distribution.html` directly. A successful root request alone does not establish that the nested guides, bundles or recordings loaded.
