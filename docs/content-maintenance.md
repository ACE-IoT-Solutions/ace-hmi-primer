# Maintaining the learning resources

## Questions

Edit `src/data/questions.json`. Each entry has a stable ID, revision, lesson topic, difficulty, prompt, exactly four distinct options, a zero-based correct index, an explanation, a source clause locator, and a basis label.

Use `Mandatory requirement` only when the cited provision actually imposes a requirement. A clause containing some requirements also contains recommendations. Use `Standard guidance`, `Standard definition`, `Applied design judgment`, or `ACE applied practice` as appropriate. Cite the licensed primary reference for standard claims and distinguish applied examples from its text.

Keep one defensible answer. Prefer plausible misconceptions to trivia about this application. Avoid claiming that arbitrary colors, temperature thresholds, click counts, or refresh settings are universally mandatory. Keep the source PDF and screenshots of its pages out of app assets and review exports. Follow the [source material rules](#using-source-material) for tables and quotations.

Increment `revision` whenever meaning, options, correct answer, or the tested principle changes. Revision changes invalidate old attempts and any affected active round; spelling-only corrections that preserve meaning need not reset practice. Do not reuse an old ID for a different concept.

Regenerate and check review artifacts:

```sh
npm run quiz:review
npm test
npm run quiz:review:check
```

The generated `docs/question-review.html` and `docs/question-review.csv` show every option, answer, rationale, clause, and basis. The CSV includes a review-notes column. Keep annotated copies separately; generation replaces both files. Independent reviewers should check that the clause supports the claim, the modal strength is correct, the answer is unambiguous, and the distractors are reasonable.

The tests expect sixty entries across ten lesson topics, with at least five per topic. Update the bank-size assertions and user-facing copy together when expanding the curriculum. Round length is defined in `src/lib/quiz.ts`. Scoring and revision validation belong to the app. After the one-time generic receiver migration, question additions, removals, answer changes, revisions, and round-length changes deploy through GitHub alone. Apps Script validates the submitted record's structure and consistency; it stores revision metadata without needing its own answer key. Only changes to the submission schema, storage, or CRM behavior require a receiver release. See the [receiver guide](../integrations/google-apps-script/README.md).

## Lessons and glossary

Edit `src/data/lessons.ts` and `src/data/glossary.ts`. Preserve stable lesson IDs because questions, bookmarks, and completion records refer to them. Add source locators to new entries. Write original summaries rather than copying the standard’s sentences or illustrations.

## Using source material

The primer teaches the standard; it does not reproduce it or replace the need to obtain it.

- **Prose:** Write original summaries. Verbatim text is allowed only as a short quotation marked as a quote, with a clause locator, and at a length consistent with fair use.
- **Tables:** Data from a standard table (for example, display styles, example decimal formatting, or example access targets) may be presented when a table is the clearest way to show it. Use our own layout and ACE styling rather than copying the original table design, cite the clause or table number, and keep labels such as "example" or "recommendation" where they apply.
- **Never include:** The PDF, page images or screenshots, copied figures, or long passages.

## Design lab

The lab’s process values are fixed teaching data. Preserve explicit labels for simulated data, stale observations, illustrative ranges, and controller acceptance. Do not imply that an entered or accepted command establishes physical process response. The comparison uses one `labScenarios` snapshot for all three presentations. `AnimatedAhu.vue` renders the original 3D-style SVG artwork; its rotation and moving air intentionally follow the fan command. `ContextualAhu.vue` places operating callouts inside the 3D equipment canvas; the Good operating schematic groups the same evidence using the shared scenario and trend renderer. Keep the contextual 3D layout a credible design attempt: judge task support without manufacturing clutter. Narrow screens reflow callouts into reading order. Keep the physical data unchanged when pausing animation or changing presentation.

The rising and recovering snapshots deliberately have identical instantaneous temperature, command, and proof values; only the history differs. Preserve that controlled comparison. The lost-proof scenario leaves the command ON and proof OFF. A spinning graphic must not be described as measured movement, and illustrated air must not be described as measured airflow. The stale scenario affects the supply-temperature link; other example signals remain available.

Test scenario switching, context equality, motion pause, reduced-motion preferences, grayscale legibility, invalid input, cancel, and confirmation after changing it. Keep specification examples labeled as original teaching language rather than standard requirements. Lab-only presentation changes do not require quiz revisions. The gap-review expansion adds twenty questions without modifying the original forty. The generic receiver supports this and future expansions without question-specific updates.

## Visual system updates

Refresh the vendored CSS from `../ace-visual-system/src/styles/system.css` intentionally and update its provenance note. Keep local layout rules in `src/style.css`. Use ACE semantic variables for application colors, source typography, 6–8 px component geometry, and visible focus indicators. The neutral operating-display example retains its teaching-specific presentation.

## Expanded scenarios and local evidence

Scenario data lives in `src/data/lab-scenarios.ts`, state helpers in `src/lib/lab.ts`, and contracts in `src/lib/lab-types.ts`. Keep all presentations on the same snapshot, including alarm acknowledgement, override metadata, point quality and whole-display connection state. Acknowledgement never clears an active condition. Write lifecycle stages distinguish intent, pending, acceptance and rejection; a rejected request cannot update the accepted target.

The source edition groups Dashboard under Functional overview and calls the chart family Graph. The style catalog includes those names and Topology rather than treating Dashboard as an additional required style. Example timing, navigation, threshold and touch targets remain recommendations or ACE choices.

Keep new source files below 500 lines. Preserve the original source-material guidance above. Audio is described without playback; units default to °C with a °F option; local timed runs are not quiz records. Independent subject-matter review is still required for formal assessment use.

## Valve travel and water-side diagnostics

`coil-diagnostics.ts` compares effective command with independent position feedback only when both are current and the illustrative travel allowance has elapsed. Values in `lab-scenarios.ts` are fixed teaching snapshots. An accepted valve write changes the effective command and resets its elapsed travel time; it never invents position feedback or water-temperature response.

The `valve-stuck` case has 92% command, 5% reported position, 6 °C entering water and 18 °C leaving water. The `warm-water` contrast has matching 92% position but 18 °C entering water. `feedback-lost` retains a stale position, suppressing any claim of a current mismatch. Water ΔT requires two current temperature observations; unavailable/retained values must not be subtracted as if current. Position agreement and temperature difference do not prove flow. The example deliberately models no water-flow sensor.

`ValveProof.vue` and `WaterDiagnostics.vue` render the same evidence in both contextual views. Keep command source/override, position feedback, sample quality and age distinct. The 120 s allowance, ±10 percentage-point tolerance and 6–8 °C supply range are illustrative site choices, not standard requirements or universal actuator specifications. Validate actual settings and installed feedback mechanisms for a facility. The model does not claim that a position mismatch proves a mechanically stuck valve; it directs investigation to actuator, linkage, valve travel and feedback.

Engineering context: [Belimo Energy Valve operating manual](https://www.belimo.com/mam/americas/technical_documents/Tech%20docs/belimo_ev-4.0-operations_manual_en-us.pdf), troubleshooting discussion, distinguishes valve/actuator, temperature sensing, hydronic availability and flow issues. This is supporting engineering context, not the source of the example's numerical settings.

## Scrollable design lab

`DesignLab.vue` now renders one fixed sequence of five examples from `lab-presentation.ts`: overview, AHU operation, coil diagnosis, point detail and operator actions. A single Default/Good/Compromise selector controls the whole page. Do not reintroduce the exercise picker, view tabs, responsibility selector or required level drill-through. The four levels are teaching labels on visible sections, not a navigation tree. Links from equipment/sensors scroll to the matching example and preserve the selected presentation.

Default uses 3D/shiny equipment with weak information grouping. Good uses `BuildingOverview.vue`, `BuildingOperation.vue` and `BuildingEquipmentDetail.vue` as plain operator graphics. Compromise uses `ShinyCampusExample.vue`, `ContextualAhu.vue` and `ShinyCoilExample.vue` to incorporate operating values, independent feedback and short written interpretation into the artwork. `LabPointExample.vue` compares a gauge with an embedded point faceplate. The same data, units, quality and selected point must survive presentation changes. Do not change process conditions to make one style appear better.

`LabActionsExample.vue` keeps `WorkstationTargetControl.vue` mounted while presentation changes, so an in-flight simulated write can complete. Only the accepted target changes; measured temperature and valve position remain observations from the selected snapshot. Disconnected writes are rejected. Alarm acknowledgement updates recognition without clearing the active condition. The public lab is fixed to the valve-travel fault snapshot; do not expose alternative process conditions before all five examples support them faithfully.

`OperatorWorkstation.vue` provides consistent frame/status treatment without navigation tabs on this page. In Default, the normal diagnostic summary is replaced with a generic equipment caption to avoid handing the bad display the same interpretation it omits. Connection failure remains explicit. `workstation.css` retains readable secondary and disabled control colors; `scrolling-lab.css` owns the sticky three-choice selector and page sections. Keep motion paused for reduced-motion users and in Good mode. Schematics scroll locally rather than causing document overflow.

All artwork is original Vue/SVG. Pipe arrows show design connections, not measured flow; no water or airflow measurement is invented. Teaching notes, clause references and scope explanations stay outside the workstation graphics. The previous exercise controllers remain as unmounted source references; their removed UI flows are replaced by tests of the shared selector, scroll links, data consistency, pending writes, units, reduced motion and mobile layouts. Legacy timed-run data is not collected or uploaded.

## Lesson navigation and terminology

Keep lesson navigation in `App.vue` on the shared hash-route/reveal path. After Vue renders the destination, focus without implicit scrolling, then explicitly scroll the lesson article to its start. Focus alone can retain the old viewport when a tall article is already partly visible on mobile Chrome. Handle repeated selection of the current lesson as well as hash changes, direct lesson links and Back/Forward. Manual scroll restoration prevents native history offsets from overriding the lesson-header destination. The skip link must focus content without replacing the active page’s route.

`learning-terms.ts` expands and links the first mention of each listed abbreviation within each lesson. `LearningText.vue` renders plain text segments and safe glossary links; do not inject HTML. `LessonCards.vue` receives the same per-lesson annotations so cards follow the reading order. Equipment tags such as AHU-01 and document identifiers such as ISA-101 remain intact. Check grammatical articles when adding terms (for example, “a human-machine interface,” not “an human-machine interface”).

Use stable glossary labels/slugs because lessons link to `#glossary/<slug>`. A linked term opens a focused definition; All glossary terms restores the full list, and search still supports acronyms and full phrases. Introduce the full term and abbreviation together, and reintroduce them in another lesson for readers arriving by direct link. The glossary now includes 55 terms, including reading aids for ANSI, ISA, clause references and the § symbol. Identify building terminology/reading aids separately from the standard’s clause-defined terms. Do not imply that a clause reference alone makes wording mandatory.
