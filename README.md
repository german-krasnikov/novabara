<img src="./apple-touch-icon.png" width="96" height="96" alt="Novabara icon: a capybara in water with two speech bubbles">

# Novabara

Novabara is a free web app for practicing Polish or English grammar and vocabulary. The interface and explanations are in Russian. You change a sentence, check the answer and rate how well you remembered it. The app uses the FSRS algorithm to schedule reviews and saves progress in your browser. You don't need an account.

**[Open Novabara](https://german-krasnikov.github.io/novabara/)** · [Learner guide](https://german-krasnikov.github.io/novabara/docs/) · [Run it locally](https://german-krasnikov.github.io/novabara/docs/distribution.html)

## Try a sentence card

1. Open **Карточки → Цепочка предложений** (Cards → Sentence chain). The Polish course is selected on first use, and the first word set is **жена · красивый** (wife · beautiful).
2. Read *To jest moja piękna żona* (“This is my beautiful wife”). Choose **Что скажешь? Дальше**, then **Перейти к заданию** to start the exercise.
3. Say “I see my beautiful wife” in Polish, starting with *Widzę…*. Choose **Показать ответ** (Show answer) and compare the endings.
4. Choose **Повторить** (Repeat) or **Вспомнил** (Remembered).

To study English, open **Настройки** (Settings) and set **Изучаемый язык** (Learning language) to **Английский**.

## What is included

- Both courses have sentence cards, vocabulary and reference tables.
- There are three B1 practice exams in Novabara's own format: two for Polish and one for English. Each has listening, reading, grammar, writing and communication sections. They are not official exams.
- **Прогресс** (Progress) shows your results. **Экспорт прогресса** saves a backup file. The web app has no way to load that file back, so clearing the site data or changing browsers starts your progress from zero.

## Privacy

Your answers, words and review schedule stay in your browser. After you finish a sentence chain or review session, the app may ask to send usage statistics through Google Analytics. It does not load the analytics script unless you choose **Разрешить** (Allow). All features work if you decline. You can change your choice in Settings with **Отправлять статистику занятий** (Send lesson statistics).

The [web privacy policy](https://german-krasnikov.github.io/novabara/web-privacy.html) lists what is sent and how long it is kept. It is in Russian.

This site also hosts pages for the native versions, which are not available in app stores: [Android privacy](https://german-krasnikov.github.io/novabara/android-privacy.html), [iOS privacy](https://german-krasnikov.github.io/novabara/ios-privacy.html), [iOS support](https://german-krasnikov.github.io/novabara/ios-support.html), [macOS privacy](https://german-krasnikov.github.io/novabara/macos-privacy.html) and [macOS support](https://german-krasnikov.github.io/novabara/macos-support.html).

## Run locally

This repository contains the built web app. You need Git and Python 3 to serve it.

```sh
git clone https://github.com/german-krasnikov/novabara.git
cd novabara
python3 -m http.server 8000 --bind 127.0.0.1
```

Open [http://127.0.0.1:8000/](http://127.0.0.1:8000/). Press Ctrl+C in the terminal to stop the server. The local copy keeps its own progress, separate from the published site. Exam recordings still load from GitHub Pages, so listening needs an internet connection.

## About this repository

GitHub Pages serves the root of `main`. The app is written in Kotlin and compiled to WebAssembly and JavaScript, with [Rive](https://rive.app/) animations. [composeApp.js](composeApp.js) picks the version your browser supports. The Kotlin source is not in this repository, and each release replaces the app files here. The [maintainer guide](AI/README.md) explains how to update the site.

## License

The original Novabara software and documentation are available under the [MIT License](LICENSE). Bundled dependencies and animations keep their own terms. See [Third-party notices](THIRD-PARTY-NOTICES.md).
