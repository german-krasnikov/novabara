# Third-party notices

The [MIT license](LICENSE) applies to the original Novabara software and
documentation in this distribution. Bundled dependencies and third-party
content remain under their respective terms, even when included inside a
compiled bundle or adapted for an exercise.

## Web runtime

| Component | Terms and notices |
| --- | --- |
| Kotlin 2.4.20 standard library | [Kotlin](https://github.com/JetBrains/kotlin/tree/v2.4.20) uses [Apache 2.0](notices/apache-2.0.txt). It includes [code from other projects](https://github.com/JetBrains/kotlin/blob/v2.4.20/license/README.md). The notices for ThreeTenBP, FDLIBM, .NET and Asmble are [below](#license-texts). |
| [kotlinx.coroutines](https://github.com/Kotlin/kotlinx.coroutines) 1.10.2 | [Apache 2.0](notices/apache-2.0.txt). Copyright 2016-2025 JetBrains s.r.o and contributors. |
| [kotlinx.serialization](https://github.com/Kotlin/kotlinx.serialization) 1.11.0, [kotlinx-browser](https://github.com/Kotlin/kotlinx-browser) 0.5.0 and [kotlinx-atomicfu](https://github.com/Kotlin/kotlinx-atomicfu) | [Apache 2.0](notices/apache-2.0.txt). |
| [ts-fsrs](https://github.com/open-spaced-repetition/ts-fsrs) 5.4.2 | The review scheduler is a Kotlin port of ts-fsrs, including its Alea random number generator by Johannes Baagøe. See the [MIT license](#mit-license). |
| Rive web runtime | `rive/rive.js` and `rive/rive.wasm` contain [@rive-app/canvas-lite 2.43.1](https://www.npmjs.com/package/@rive-app/canvas-lite/v/2.43.1). Only the source map reference was removed from `rive.js`. See the [Rive MIT license](notices/rive-web.txt). |
| Skia | `rive/rive.wasm` includes code from Skia. See the [Skia license](notices/skia.txt). |

With your consent, `analytics.js` loads the Google tag script from Google's server. This distribution does not include a copy of that script.

## Word frequency lists

The vocabulary sections in the app bundles include data from these lists.

| Course | Source and changes |
| --- | --- |
| Polish | [Leksjo word frequencies](https://github.com/KubaCiolo/leksjo-dane/blob/01782aa92cc842d0d3199079eba47ecbf05879e1/dane/nkjp-frekwencja.csv), counted in the manually annotated one-million-word subcorpus of the [National Corpus of Polish](http://nkjp.pl/) (NKJP), version 1.2. Licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Novabara uses the first 1,000 lemmas with their ranks and counts. |
| English | [Wikipedia Word Frequency](https://github.com/IlyaSemenov/wikipedia-word-frequency/blob/798ea9062d6e5aed1fa87deeeda1cd99d5b37903/results/enwiki-2023-04-13.txt) by Ilya Semenov, under the [MIT license](#mit-license). Novabara uses the first 1,000 words with their ranks and counts. |

## Rive animations

These assets are distributed unmodified under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

| File | Credit |
| --- | --- |
| `rive/again.riv` | [Check/Error](https://rive.app/marketplace/2276-4497-checkerror/) by **gytly**. |
| `rive/chain-complete.riv` | [Rive's animated emojis](https://rive.app/marketplace/1714-4322-rives-animated-emojis/) by **JcToon**. |
| `rive/confetti.riv` | [Confetti Explosion](https://rive.app/marketplace/1456-2840-confetti-explosion/) by **danny.jamesbuckley**. The copy used by Novabara comes from the Rive iOS demo and also carries the [Rive iOS MIT notice](notices/rive-ios.txt). |

## Exam content

The B1 practice exams use twelve recordings and twelve illustrations created
for Novabara. The recordings are in [exam-audio/pl/b1/](exam-audio/pl/b1/) and
[exam-audio/en/b1/](exam-audio/en/b1/), and the illustrations are in [exam-images/shared/](exam-images/shared/).

## Earlier distributions

The [previous web build](https://github.com/german-krasnikov/novabara/tree/1dc7f7059b8593b41126efa51b8c34b15a21dcd7)
used additional runtime components. The project keeps their notices here for
readers of those releases.

| Component | Terms and notices |
| --- | --- |
| js-joda core 3.2.0 | [BSD-3-Clause license](notices/js-joda-core.txt) and [bundled copyright notices](https://github.com/german-krasnikov/novabara/blob/1dc7f7059b8593b41126efa51b8c34b15a21dcd7/composeApp.js.LICENSE.txt). |
| Compose Multiplatform and Skiko | Upstream [Compose Multiplatform](https://github.com/JetBrains/compose-multiplatform) and [Skiko](https://github.com/JetBrains/skiko) projects use [Apache 2.0](notices/apache-2.0.txt). |
| Skia | [Skia license](notices/skia.txt). |

The [older exam collection](https://github.com/german-krasnikov/novabara/blob/1dc7f7059b8593b41126efa51b8c34b15a21dcd7/THIRD-PARTY-NOTICES.md#exam-content)
has separate credits for Polish certification materials and Voice of America recordings.

## License texts

### MIT license

This text applies to the following components:

- ts-fsrs: Copyright (c) 2026 Open Spaced Repetition
- Alea: Copyright (C) 2010 by Johannes Baagøe <baagoe@baagoe.org>
- Wikipedia Word Frequency: Copyright (c) 2015 Ilya Semenov
- Asmble: Copyright (c) 2018 Chad Retz
- .NET: Copyright (c) .NET Foundation and Contributors

```text
Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

### ThreeTenBP license

```text
Copyright (c) 2007-present, Stephen Colebourne & Michael Nascimento Santos.

All rights reserved.

Redistribution and use in source and binary forms, with or without
modification, are permitted provided that the following conditions are met:

* Redistributions of source code must retain the above copyright notice,
  this list of conditions and the following disclaimer.

* Redistributions in binary form must reproduce the above copyright notice,
  this list of conditions and the following disclaimer in the documentation
  and/or other materials provided with the distribution.

* Neither the name of JSR-310 nor the names of its contributors
  may be used to endorse or promote products derived from this software
  without specific prior written permission.

THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS
"AS IS" AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT
LIMITED TO, THE IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR
A PARTICULAR PURPOSE ARE DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT OWNER OR
CONTRIBUTORS BE LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL,
EXEMPLARY, OR CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT LIMITED TO,
PROCUREMENT OF SUBSTITUTE GOODS OR SERVICES; LOSS OF USE, DATA, OR
PROFITS; OR BUSINESS INTERRUPTION) HOWEVER CAUSED AND ON ANY THEORY OF
LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY, OR TORT (INCLUDING
NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE OF THIS
SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.
```

### FDLIBM license

```text
Copyright (C) 1993 by Sun Microsystems, Inc. All rights reserved.

Developed at SunSoft, a Sun Microsystems, Inc. business.
Permission to use, copy, modify, and distribute this
software is freely granted, provided that this notice
is preserved.
```
