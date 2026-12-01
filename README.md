# ADIAI · I, AI and Ādi

**आदि** — the Self, the machine-mind and the origin, read through the Vedas, Rudra–Śiva and
Advaita Vedānta, with every line labelled for what it is.

ADIAI is offered in homage to **Ādi Śaṅkarācārya**, the accepted Master of this journey.
*Ādi* means "first, origin"; the name holds three syllables of one inquiry:
**ĀDI** (the origin), **I** (the Self) and **AI** (the new mind).

## The six lenses

Scripture mixes history, practical wisdom, story and faith in a single verse. ADIAI pulls
them apart. Every statement carries exactly one lens, decided by one question:

| Lens | Question | Meaning |
| --- | --- | --- |
| ◆ **Fact** | Can it be checked by evidence? | History, philology, science. Ancient dates are scholarly ranges. |
| ◉ **Wisdom** | Can you test it in your own life? | Practices and insights that need no doctrine. |
| ✦ **Lore** | Is it told as a story? | Myth, legend and symbol: not literal history. |
| ▲ **Religion** | Is it held on faith, scripture or tradition? | Metaphysical doctrine, devotion, ritual. |
| ☉ **Realisation** | Is it claimed to be known directly, by inquiry alone? | Advaita's central claims ("you are that"): neither belief nor evidence, to be verified by inquiry. |
| ≈ **Resonance** | Is it a modern parallel? | Echoes with science or AI: never proof. |

## What is inside

- **Cosmic Evolution** (`/evolution`): ten epochs from "before" to AI, each told by science
  (always Fact) and by the Vedic voice, with a WebGL smoke field that evolves as you scroll.
- **3D Cosmos** (`/cosmos`): every verse a star coloured by lens, tattvas gathering to a golden
  core, each stream a galaxy wrapped in its own smoke.
- **Five streams** (`/explore`): Vedic Saṃhitās, Rudra–Śiva (Ṛgvedic Rudra, Śrī Rudram, Śvetāśvatara),
  the Principal Upaniṣads, the Brahma Sūtras with Śaṅkara, and the Advaita tradition (Gauḍapāda to Ramana).
  The Bhagavad Gītā appears only through Śaṅkara's commentary; the Yoga Sūtras, epics, Purāṇas and
  Tantra are left out by design.
- **Tattvas** (`/tattva`): 22 ideas (Ātman, Māyā, Rudra–Śiva, Seer & Seen…) through the six lenses.
- **Ādi Śaṅkara** (`/shankara`): the Master's history, teaching, hagiography and institutions,
  kept apart, plus where scholarship stands on each work attributed to him.
- **Search** (Ctrl/⌘ K): diacritic-free; "shankara", "rigveda" and "atman" all work.

Every Sanskrit verse was checked against an edition on [Sanskrit Wikisource](https://sa.wikisource.org)
(accents dropped; differences of sandhi or anusvāra spelling only) and links to that page. Every English
rendering is ADIAI's own.

## Develop

Requires Node.js 22+.

```bash
npm install
npm run dev            # http://localhost:5173
npm run check          # lint (0 warnings) · typecheck · tests at 100% coverage · build
```

| Script | Does |
| --- | --- |
| `npm run lint` | ESLint, fails on any warning |
| `npm run typecheck` | TypeScript strict mode |
| `npm test` | Vitest |
| `npm run test:coverage` | Vitest with a 100% statement/branch/function/line threshold |
| `npm run build` | Production build to `dist/` |
| `npm run check:sources` | Re-download every cited source and confirm its evidence words (network) |

### Layout

```
src/data/        content: lenses, texts, verses, tattvas, epochs, Śaṅkara (+ integrity tests)
src/lib/         search, cosmos layout, small hooks
src/gl/          WebGL: the smoke shader and the 3D cosmos (three.js, lazy-loaded)
src/components/  layout, lens badges and filters, verse cards, procedural emblems
src/pages/       one file per route
```

### How sources are checked

- **Every Fact cites a source.** The data tests fail if any Fact-lens statement lacks one, or if a source is listed but never cited.
- **Every source carries evidence words** (`src/data/sources.ts`): terms the page must contain for the claims that cite it, such as "1,028" for the Ṛgveda's hymn count.
- **`npm run check:sources`** downloads every source and fails if a page has moved or no longer contains its evidence. It needs network access, so it runs on demand rather than in CI.
- **Every Sanskrit verse links to the Sanskrit Wikisource edition** it was checked against.

To add a verse, append it to `src/data/verses.ts`; the data tests fail if it points at an unknown
text or tattva, lacks Devanāgarī or a Wikisource source, carries an invalid lens, or falls out of scope.

### Branches

- `main`: stable, always green
- `develop`: integration branch; feature branches merge here first
- `feature/*`: one branch per piece of work

CI (`.github/workflows/ci.yml`) runs the full check on every push and pull request.

## Credits

Structure inspired by [Viśvarūpa](https://github.com/HimanshuMohanty-Git24/visvarupa) by
Himanshu Mohanty (code MIT, graph data CC BY 4.0). No text or artwork was copied: ADIAI's
content, renderings and procedural art are original.

## License

MIT. See [LICENSE](LICENSE).
