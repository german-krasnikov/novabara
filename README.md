# Biome Lingua

Practice Polish or English through a Russian-language interface. Start with the Polish sentence *To jest moja piękna żona* (“This is my beautiful wife”). How would you say “I see my beautiful wife”? Try the sentence, reveal the answer, and rate how well you remembered it. The app saves progress in your browser and schedules reviews using FSRS.

**[Open Biome Lingua](https://german-krasnikov.github.io/biome-lingua/)** · [Learner guide](https://german-krasnikov.github.io/biome-lingua/docs/) · [Local distribution guide](https://german-krasnikov.github.io/biome-lingua/docs/distribution.html)

<details>
<summary>Watch five terminal tasks</summary>

![Animated terminal session with five verified tasks](examples/terminal/terminal.svg)

</details>

<details>
<summary>See the same tasks in a Claude Desktop conversation</summary>

Illustrated conversations about pasted terminal output. The app itself runs in the browser.

![Illustrated conversation using the captured results](examples/terminal/chat.svg)

</details>

<details>
<summary>Copy the commands and read the complete output</summary>

[Open the five text walkthroughs and their prerequisites](examples/terminal/README.md).

</details>

## Try a sentence card

1. Open Cards → Sentence Chain. Polish is selected on first use. Look for the exercise with the words “wife” and “beautiful.”
2. Read the prompt and advance to the exercise. Reformulate the sentence starting with *Widzę…* (“I see…”), then reveal the answer and check the endings.
3. Choose the rating for “repeat” or “remembered.” To try the English course, open Settings and change the language you are learning to English.

The menu names above are English translations of the Russian interface. The app also includes vocabulary practice, reference tables, listening exercises, and exam tasks. To move your results to another browser, export them from the Progress screen.

## Run locally

The repository contains the built web app, including exam recordings. With Git and Python 3 installed, run the following commands.

```sh
git clone https://github.com/german-krasnikov/biome-lingua.git
cd biome-lingua
python3 -m http.server 8000 --bind 127.0.0.1
```

Open [the local app](http://127.0.0.1:8000/) and try the first card. Press Ctrl+C in the terminal to stop the server. The local app and GitHub Pages each have their own browser storage. Some listening exercises fetch MP3 files from GitHub Pages even when you serve the app locally.

## Update the published build

GitHub Pages serves the root of `main`. The entry point is [index.html](index.html). The [loader](composeApp.js) checks browser support for the required WebAssembly features and chooses the Wasm or JavaScript application bundle. The distribution includes [exam audio](exam-audio/), [exam images](exam-images/), and [Rive animations](rive/).

To update the site, copy in the generated distribution from the Compose build project. Keep the loader, JavaScript bundles, and Wasm files from the same build and preserve the asset paths. This checkout contains the deployment artifacts only. Before publishing, serve the updated files locally, complete a card, switch courses, and play a listening exercise.

[Maintainer guide](AI/README.md)

## License

The original Biome Lingua software and documentation are available under the
[MIT License](LICENSE). Bundled dependencies, animations, and third-party exam
materials retain their own terms. See [Third-party notices](THIRD-PARTY-NOTICES.md).
