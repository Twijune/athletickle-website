# Claims and evidence register

Verified against local source on 23 September 2026. Source inspection establishes implementation, not release availability or measured training outcomes. Recheck against the release candidate before store submission.

App roots: `../ParkourTrainingApp` (PK), `../Athletickle STR` (STR), relative to the website repository.

| Claim | Edition | Evidence under app root | Required qualification |
|---|---|---|---|
| 12- or 24-week roadmap | Both | `src/services/ProgramService.ts`, `src/screens/CreateProgramScreen.tsx` | Three or six four-week blocks; only first block is materialized initially |
| One-month introductory trial | Both | Google Play 1.1 offer settings, verified 21 December | New subscribers to that app. Subscription renews automatically unless cancelled. |
| 21-day unlock pacing | Both | `UNLOCK_MIN_DAYS` in `src/services/ProgramService.ts` | Also applies to subscribers |
| Two-day reduced-volume mode | STR | `src/data/prog.json` minimalEffectiveDose, Create screen | Selected at creation and persists; no promised workout duration |
| Muscle/strength and upper/lower emphasis | STR | Create screen; `src/services/VolumeService.ts` | A programming bias, not an absolute filter |
| Add / hold / reduce progression cues | STR only | `src/services/ProgressionService.ts`, ProgramDetail screen | Direction, not a prescribed kg value; no current-block rewrite |
| Pre-save swaps | Both | `getSwapCandidates`/`swapExercise` in MesocycleService; ProgramDetail | Eligible equivalent slots only; saved plan fixed; dose preserved |
| Beginner free-weight mode | Both | teachingMode in Create and MesocycleService | Fundamental-lift programming, not technique assessment |
| Exercise demo links | Both | exercises.json Link; ProgramDetail Linking.openURL | External links require internet; not every movement has one |
| No Athletickle account; local training data | Both | StorageService, ProgramService | Discord and external providers are separate; no cloud restore/sync |
| Program export | Both | ProgramDetail handleExport/Share.share | Shared text, not an importable backup |
| Parkour-frequency input | PK | Create screen; VolumeService | Complementary strength/power, not generated technical parkour sessions |
| Optional logging | Both | generation independent of WorkoutLog; logging screen | STR has extra log-based cues; PK does not |
| Scheduled deloads | Both | prog.json; MesocycleService | Avoid exact realized-volume guarantees; integer dosing and special cases apply |
| Coaching background | Founder | Owner's founder-profile.md and supplied public identity | Mika; MSc Exercise Physiology; parkour since 2005, coaching since 2006; Athletica co-founder. Company client counts are not app users. Not an app endorsement or outcomes study |
| Teaching and academic background | Co-founder | Supplied by Antti Vuoriainen, 24 September 2026 | Antti Vuoriainen; M.Ed and M.Sc (Master of Sport Sciences); parkour teaching in Finland 2008–2024; currently a researcher. Field and institution intentionally unnamed. Not an endorsement or outcomes claim |

Both data files contain 258 exercise rows and 255 nonempty Link fields. STR excludes 51 Impact rows during selection, so its non-impact pool is 207 (204 linked) before other eligibility filters. Count links, not verified videos. Ten distinct block types exist across editions; not every user receives every type. Eccentric overload is a session style, not a separate STR block.

## Do not reuse

- “Join thousands”, “no more plateaus”, “only app”, unsupported competitor superiority or unverified competitor prices.
- Climbing, surfing or snowboarding as currently available sport programs.
- Strength+Cardio or Strength+Mobility tracks as existing products.
- “Every exercise can be swapped”, “every exercise has video”, or “fully offline” without qualifications.
- Session-by-session automatic adaptation, body monitoring or fatigue detection.
- A no-equipment claim based on the bodyweight preference.
- Separate sprint/speed training as a visible PK option; those controls are disabled.
- “Four months”: the available lengths are 12 or 24 weeks.
- Health, medical, rehab, diagnostic or injury-prevention promises, consistent with both repositories' AGENTS.md.

Use the new edition briefs instead of unverified language from older pitch drafts. Exact store prices and release dates are intentionally omitted until confirmed in the stores.

## Founder identity and confidentiality

Use **Mika — Founder of Athletickle** publicly. The profile draft is the editorial source; it is not a public asset. Never publish athlete, team or client names, even in future campaign drafts; avoid uniquely identifying combinations of sport and achievement. The current bio omits the individual indoor-rowing world champion and the unresolved Parkour Akatemia end date. Portrait will be supplied by Mika. The co-founder is credited as **Antti Vuoriainen, M.Ed, M.Sc — Co-founder of Athletickle**; research field and institution stay unnamed.

## Strength Android release — 13 November 2026

The public Google Play listing for `com.athletickle.str` returned HTTP 200 with the title “Athletickle Strength” and an Install action for `gl=FI` and `gl=US` (English). This verifies the public listing in those storefronts, not every country or device. The 1.0 listing described a free first four-week block. That offer is superseded by the 1.1 plan below.

Download: https://play.google.com/store/apps/details?id=com.athletickle.str
Product page: https://athletickle.com/strength

## Google Play 1.1 — 21 December 2026

Both Android apps have an active Google Play one-month trial on monthly and yearly plans. Google Play limits it to customers who have never subscribed in that app. Switching plans does not grant another trial. The plan renews automatically unless cancelled. Avoid fixed savings percentages across markets.

In 1.1, an active trial or subscription is required to generate a program or unlock another block. A four-week training block and a calendar month of billing are different. The minimum interval between generated blocks is 21 days. Existing training remains on the device after expiry. Only advertise the offer on Google Play until other stores are configured.

## Strength 1.1 programming examples · 22 December 2026

Eight reachable block types across eligible profiles. Hypertrophy, High-Volume Hypertrophy, Strength-Hypertrophy, Static, Neural/Strength, STR + Volume, Daily Undulating and Weekly Undulating. The last four require at least intermediate experience. Other settings can narrow selection. Explosive is excluded from Strength roadmaps. Distinguish block types from session types and avoid ranking competitors.

For the comparison in StrengthRoadmap.tsx, use ProgramService.generateProgram at 8d3793b with three strength sessions, zero other sport sessions, intermediate experience, moderately active, three blocks and all special flags off. Reset a test-only pseudorandom sequence before each run with the seed below, next unsigned 32-bit value = 1664525 × previous + 1013904223 modulo 2³², then divide by 2³². Change trainingFocus and the seed only.

- neural (Strength), seed 2027 → Strength-Hypertrophy → Neural/Strength → STR + Volume
- hypertrophy (Muscle), seed 2032 → Strength-Hypertrophy → High-Volume Hypertrophy → Hypertrophy
- balanced (Both), seed 2031 → Strength-Hypertrophy → Daily Undulating → Strength-Hypertrophy

The seeds were picked to show common sequences; for this profile each appears in roughly 3–5% of generated plans, among more than 100 possible sequences. Goal changes the odds, not a fixed outcome, so never present an example as the plan a goal produces. The same opening type does not imply identical exercise prescriptions. Verify against src/services/ProgramService.ts, src/data/prog.json and src/i18n/en.ts when updating.
