# Biome Lingua in the terminal

Run from a distribution checkout with Python 3, curl, ffprobe and file. For the HTTP examples, start `python3 -m http.server 18743 --bind 127.0.0.1` in another terminal. These examples exercise the web distribution and its learning materials.

## Check the local trainer is being served

```sh
curl -fsS localhost:18743 | sed -n 's/.*<title>\(.*\)<\/title>.*/\1/p'
```

```text
Biome Lingua
```

## Find the available English listening levels

```sh
ls exam-audio/EN-ORIG-*.mp3
```

```text
exam-audio/EN-ORIG-A1.mp3
exam-audio/EN-ORIG-A2.mp3
exam-audio/EN-ORIG-B1.mp3
exam-audio/EN-ORIG-B2.mp3
```

## Measure the A1 listening exercise before a lesson

```sh
ffprobe -v error -show_entries format=duration -of csv=p=0 exam-audio/EN-ORIG-A1.mp3
```

```text
29.570612
```

## Check the illustration for the 2019 B2 listening exercise

```sh
file exam-images/B2-2019-listening-IV.png
```

```text
exam-images/B2-2019-listening-IV.png: PNG image data, 1240 x 445, 8-bit/color RGB, non-interlaced
```

## Verify the server delivers the graphics runtime as WebAssembly

```sh
curl -fsSI localhost:18743/skiko.wasm | grep -i '^Content-type:'
```

```text
Content-type: application/wasm
```
