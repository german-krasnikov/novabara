# Novabara

**Take one Polish sentence through five changes. Check every ending.**

A free web app for Russian speakers to practice Polish case endings with spaced repetition. The interface is in Russian. No account. English course too.

**[Читать по-русски](#по-русски)**

[![You know the word. The ending slips. Six Polish sentences lined up on the word żona, whose ending changes from a to ę, y and ie. A capybara rests in warm water with a lost letter a on its head.](https://raw.githubusercontent.com/german-krasnikov/novabara/readme-assets/film.svg)](https://german-krasnikov.github.io/novabara/)

Illustration of the app's first sentence chain. The app itself looks simpler. [See all five steps](#one-sentence-five-changes). **Вспомнил** means "I remembered". **Цепочка завершена** means "Chain complete".

**[Open Novabara](https://german-krasnikov.github.io/novabara/)** · **[Get it on Google Play](https://play.google.com/store/apps/details?id=app.novabara)** · [Learner guide](https://german-krasnikov.github.io/novabara/docs/) · [Your data](#your-data-and-the-limits) · [Run the built site](#run-the-built-site)

## По-русски

**Слово знаешь. Подводит окончание.** Novabara — бесплатный тренажёр польских падежей для русскоговорящих. Одно предложение проходит пять изменений, и после каждого видно, что изменилось и почему.

*To jest moj**a** piękn**a** żon**a**.* → *Widzę moj**ą** piękn**ą** żon**ę**.*

Отвечай вслух, печатай или выбирай пропущенное слово. Можно выбрать стиль объяснений, например через сравнение с русским. Темы возвращаются по системе интервальных повторений. Есть и курс английского.

Регистрация не нужна, прогресс хранится в браузере. Если очистить данные сайта, он начнётся с нуля.

**[Открыть Novabara](https://german-krasnikov.github.io/novabara/)** · **[Novabara в Google Play](https://play.google.com/store/apps/details?id=app.novabara)**

## Make Your First Sentence

Nothing to install. The Polish course opens first.

1. [Open Novabara](https://german-krasnikov.github.io/novabara/). The first card is ready: *To jest moja piękna żona* ("This is my beautiful wife"). Choose **Что скажешь? Дальше** (Next), then **Перейти к заданию** (Go to the task). If the page stays blank, give it a moment and check that JavaScript is on.
2. Start with *Widzę…* and say "I see my beautiful wife" in Polish. Choose **Показать ответ** (Show answer). You see *Widzę moj**ą** piękn**ą** żon**ę**.* The app does not listen, so you compare the endings yourself.
3. Scroll down and rate yourself. On this new card, **Повторить** (Repeat) makes the skill due again in 1 minute, **Вспомнил** (Remembered) in 10. The next card starts from the correct sentence.

- **Want the app to check you?** In step 2, choose **Напечатать ответ** (Type the answer), then **Проверить и показать ответ** (Check and show the answer). You need a Polish keyboard: *zone* does not match *żonę*.
- **No Polish keyboard?** Choose **Собрать из слов** (Build from words) and pick the missing word. The app checks that too.
- **Learning English?** Open **Настройки → Изучаемый язык** (Settings → Learning language) and choose **Английский**.

## One Sentence, Five Changes

This is the first chain in the app. Each correct sentence is the start of the next task. **Bold** marks what the app highlights.

| Your task | Correct sentence |
|---|---|
| Start here | *To jest moja piękna żona.* |
| Say that you see her | *Widzę moj**ą** piękn**ą** żon**ę**.* |
| Put it in the past, as a man would say it | ***Widziałem** moją piękną żonę.* |
| Make it negative | *Nie widziałem moj**ej** piękn**ej** żon**y**.* |
| Change "my" to "their" | *Nie widziałem **ich** pięknej żony.* |
| Say that you are talking about her | *Mówię o ich pięknej żon**ie**.* |

One noun, four cases: nominative *żona*, accusative *żonę*, genitive *żony*, locative *żonie*. The app explains each change in Russian and lists all five answers at the end.

## What You Can Practice

- **Sentence chains.** Pick a word pair, such as "wife · beautiful". There are 87 Polish pairs and 21 English ones.
- **Rules your way.** Start from the rule, a situation or a comparison with Russian, or keep theory to a minimum.
- **Single skills.** Practice one of 26 Polish or 20 English grammar skills, or review what is due.
- **Words.** Choose from 50 Polish or 60 English ready cards, or add your own. Recognizing a word and recalling it have separate schedules.
- **Tables, gaps and dialogues.** Look up endings and tenses, fill a gap, find the error, or play one of two short dialogues per course.
- **B1 practice exams.** Two Polish and one English, with grammar, reading, listening, writing and communication. The format is Novabara's own, not an official exam. Exam screens and tasks use the language you study.

## How One Sentence Leads to the Next

![A Polish sentence goes to your answer, then to the correct sentence with its new endings marked and a rating. That sentence returns as the next question.](https://raw.githubusercontent.com/german-krasnikov/novabara/readme-assets/how-it-works.svg)

1. You get a sentence and one change to make. Say the answer, type it or choose the missing word.
2. You see the correct sentence and what changed. The app compares typed and chosen answers. If you spoke, you compare.
3. Your rating schedules that grammar skill with FSRS, a spaced repetition algorithm. In the picture, **Вспомнил** brings it back in 10 minutes. In a sentence chain, the correct sentence becomes the start of the next card.

## Your Data and the Limits

- **No account, no ads.** Your answers, words and schedule stay in this browser.
- **Statistics are your choice.** After a chain or review session, the app may ask to send usage statistics. Google Analytics loads only if you choose **Разрешить** (Allow), and everything works if you decline. To change your mind, use **Отправлять статистику занятий** (Send practice statistics) in Settings. See [what is sent and how long it is kept](https://german-krasnikov.github.io/novabara/web-privacy.html), in Russian.
- **Progress stays in one browser.** Clearing site data erases it, and another browser starts from zero. **Экспорт прогресса** (Export progress) saves a file, but the web app cannot load it back. You can export and import your word list on the **Слова** (Words) tab.
- **No reminders in the browser.** Open the app to see what is due.
- **Listening needs an internet connection.** Exam recordings load from GitHub Pages.

## Run the Built Site

This repository holds the built app, compiled to WebAssembly and JavaScript. Its Kotlin source is not here. To serve the app on your computer, you need Git and Python 3:

```sh
git clone https://github.com/german-krasnikov/novabara.git
cd novabara
python3 -m http.server 8000 --bind 127.0.0.1
```

Open [http://127.0.0.1:8000/](http://127.0.0.1:8000/). Press Ctrl+C in the terminal to stop. If the port is busy, use `8001` in both places. Do not open `index.html` from disk: the page stays blank.

The local copy keeps its own progress, and its exam recordings still come from GitHub Pages. See [troubleshooting](https://german-krasnikov.github.io/novabara/docs/distribution.html#troubleshooting) if something does not load, or the [maintainer guide](AI/README.md) to update the site.

<details>
<summary>Privacy and support pages for the native versions</summary>

The Android app is on [Google Play](https://play.google.com/store/apps/details?id=app.novabara). The iOS and macOS versions are not in the App Store yet. This site hosts their pages: [Android privacy](https://german-krasnikov.github.io/novabara/android-privacy.html), [iOS privacy](https://german-krasnikov.github.io/novabara/ios-privacy.html), [iOS support](https://german-krasnikov.github.io/novabara/ios-support.html), [macOS privacy](https://german-krasnikov.github.io/novabara/macos-privacy.html) and [macOS support](https://german-krasnikov.github.io/novabara/macos-support.html).

</details>

## License

The original Novabara software and documentation are available under the [MIT License](LICENSE). Bundled dependencies and animations keep their own terms. See [Third-party notices](THIRD-PARTY-NOTICES.md).
