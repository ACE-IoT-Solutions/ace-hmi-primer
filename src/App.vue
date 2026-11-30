<script setup lang="ts">
import { computed, nextTick, onMounted, onUnmounted, ref } from "vue";
import DesignLab from "./components/DesignLab.vue";
import QuizPage from "./components/QuizPage.vue";
import { lessons, standardTitle, standardUrl } from "./data/lessons";
import LearningText from "./components/LearningText.vue";
import { annotateLesson, glossarySlug } from "./lib/learning-terms";
import LessonCards from "./components/LessonCards.vue";
import { checklist } from "./data/review-checklist";
import { questions } from "./lib/quiz";
import { glossary } from "./data/glossary";
import aceMark from "./assets/brand/ace-mark.svg";

type Page = "learn" | "lab" | "quiz" | "glossary" | "review";
const nav: { id: Page; label: string }[] = [
  { id: "learn", label: "Learn" },
  { id: "lab", label: "Design lab" },
  { id: "quiz", label: "Quiz" },
  { id: "glossary", label: "Glossary" },
  { id: "review", label: "Review checklist" },
];
const page = ref<Page>("learn");
const activeLesson = ref("purpose");
const lesson = computed(
  () => lessons.find((l) => l.id === activeLesson.value) ?? lessons[0]!,
);
const search = ref("");
const glossarySelection = ref("");
const lessonText = computed(() => annotateLesson(lesson.value));
const filteredGlossary = computed(() =>
  glossary.filter((item) =>
    glossarySelection.value
      ? item[0] === glossarySelection.value
      : item.join(" ").toLowerCase().includes(search.value.toLowerCase()),
  ),
);
const completed = ref<string[]>([]);
const storageWarning = ref("");
const checks = ref<string[]>([]);

let revealVersion = 0;
let previousScrollRestoration: ScrollRestoration | undefined;
async function revealContent(id: string) {
  const version = ++revealVersion;
  await nextTick();
  // Focus alone may keep a partly visible article at the old scroll offset on mobile Chrome.
  requestAnimationFrame(() => {
    if (version !== revealVersion) return;
    const element = document.getElementById(id);
    element?.focus({ preventScroll: true });
    element?.scrollIntoView({ block: "start", behavior: "instant" });
  });
}
function syncHash(initial = false) {
  const [target, id] = window.location.hash.slice(1).split("/");
  page.value = nav.some((n) => n.id === target) ? (target as Page) : "learn";
  const lessonRoute = target === "learn" && lessons.some((l) => l.id === id);
  if (lessonRoute) activeLesson.value = id!;
  const term =
    target === "glossary" && id
      ? glossary.find((item) => glossarySlug(item[0]!) === id)
      : undefined;
  glossarySelection.value = term?.[0] ?? "";
  if (target === "glossary") search.value = term?.[0] ?? "";
  if (lessonRoute) void revealContent("lesson-content");
  else if (term) void revealContent(`glossary-${glossarySlug(term[0]!)}`);
  else if (!initial) void revealContent("main");
}
const onHashChange = () => syncHash();
function navigate(target: Page, id?: string) {
  const hash = `#${target}${id ? `/${id}` : ""}`;
  if (window.location.hash === hash) syncHash();
  else window.location.hash = hash;
}
function selectLesson(id: string) {
  navigate("learn", id);
}
function openLesson(id: string) {
  selectLesson(id);
}
function markComplete() {
  completed.value = completed.value.includes(lesson.value.id)
    ? completed.value.filter((id) => id !== lesson.value.id)
    : [...completed.value, lesson.value.id];
  try {
    localStorage.setItem("ace-hmi-lessons-v1", JSON.stringify(completed.value));
  } catch {
    storageWarning.value =
      "Lesson completion could not be saved. It will last for this visit.";
  }
}
function printChecklist() {
  window.print();
}
onMounted(() => {
  previousScrollRestoration = history.scrollRestoration;
  history.scrollRestoration = "manual";
  syncHash(true);
  window.addEventListener("hashchange", onHashChange);
  try {
    const saved = JSON.parse(
      localStorage.getItem("ace-hmi-lessons-v1") ?? "[]",
    );
    if (Array.isArray(saved))
      completed.value = saved.filter(
        (id) => typeof id === "string" && lessons.some((l) => l.id === id),
      );
  } catch {
    storageWarning.value =
      "Saved lesson progress could not be read. You can still use every lesson.";
  }
});
onUnmounted(() => {
  revealVersion++;
  window.removeEventListener("hashchange", onHashChange);
  if (previousScrollRestoration)
    history.scrollRestoration = previousScrollRestoration;
});
</script>

<template>
  <a class="skip-link" href="#main" @click.prevent="revealContent('main')"
    >Skip to content</a
  >
  <header class="site-header">
    <a class="brand" href="#learn" aria-label="ACE HMI Primer home"
      ><img class="brand-logo" :src="aceMark" alt="" aria-hidden="true" /><span
        ><strong>HMI PRIMER</strong><small>BY ACE IoT</small></span
      ></a
    ><span class="header-caption">DESIGN FOR THE HUMAN IN THE LOOP</span
    ><a class="standard-link" :href="standardUrl" target="_blank" rel="noopener"
      >ISA-101 source</a
    >
  </header>
  <nav class="main-nav" aria-label="Main navigation">
    <a
      v-for="item in nav"
      :key="item.id"
      :href="`#${item.id}`"
      :aria-current="page === item.id ? 'page' : undefined"
      >{{ item.label }}</a
    >
  </nav>
  <main id="main" tabindex="-1">
    <template v-if="page === 'learn'">
      <section class="hero">
        <div>
          <span class="eyebrow">A PRACTICAL INTRODUCTION TO ISA-101</span>
          <h1>Good displays.<br /><em>Better decisions.</em></h1>
          <p>
            Help operators see what matters, understand what is changing, and
            act with confidence. Learn the principles behind effective
            human-machine interfaces (HMIs).
          </p>
          <div class="actions">
            <a
              class="primary button"
              href="#learn/purpose"
              @click.prevent="selectLesson('purpose')"
              >Start learning</a
            ><a class="button" href="#lab">Open the design lab</a>
          </div>
          <p class="hero-meta">
            {{ lessons.length }} lessons · 5 graphic examples ·
            {{ questions.length }} practice questions
          </p>
        </div>
        <div
          class="hero-preview"
          aria-label="Illustrative HMI temperature display"
        >
          <div class="section-top">
            <span>AHU-01 / SUPPLY AIR</span
            ><span class="tag">DESIGN STUDY</span>
          </div>
          <div class="preview-value">
            24.4 <span>°C</span><small>Target 16.0 °C</small>
          </div>
          <svg
            viewBox="0 0 340 100"
            role="img"
            aria-label="Temperature rising above its target"
          >
            <path d="M0 70H340 M0 35H340" stroke="#444b5b" stroke-width="1" />
            <path
              d="M0 72L55 69L110 64L165 52L220 35L275 20L340 4"
              fill="none"
              stroke="#adfcf9"
              stroke-width="3"
            />
            <path
              d="M0 76H340"
              fill="none"
              stroke="#aeb3bf"
              stroke-dasharray="6 5"
            />
          </svg>
          <div class="preview-alert">⚠ SUPPLY TEMPERATURE HIGH</div>
          <p>Actual. Target. Direction. A reason to pay attention.</p>
        </div>
      </section>
      <div class="course-bar">
        <span
          ><strong>{{ completed.length }} of {{ lessons.length }}</strong>
          lessons marked complete</span
        ><progress
          :value="completed.length"
          :max="lessons.length"
          aria-label="Lessons marked complete"
        /><span>Based on {{ standardTitle }}</span>
      </div>
      <p v-if="storageWarning" role="status" class="notice">
        {{ storageWarning }}
      </p>
      <section class="learning-layout">
        <nav class="lesson-menu" aria-label="Lessons">
          <span class="eyebrow">THE LEARNING PATH</span
          ><a
            v-for="(item, i) in lessons"
            :key="item.id"
            :href="`#learn/${item.id}`"
            :aria-current="lesson.id === item.id ? 'true' : undefined"
            @click.prevent="selectLesson(item.id)"
            ><span class="lesson-number">{{
              String(i + 1).padStart(2, "0")
            }}</span
            ><span
              >{{ item.title
              }}<small v-if="completed.includes(item.id)"
                >Marked complete</small
              ></span
            ></a
          >
        </nav>
        <article id="lesson-content" class="panel lesson-content" tabindex="-1">
          <span class="eyebrow"
            >LESSON {{ lessons.indexOf(lesson) + 1 }} /
            {{ lessons.length }}</span
          >
          <h2>{{ lesson.title }}</h2>
          <p class="lead"><LearningText :segments="lessonText.summary" /></p>
          <details class="reference-guide">
            <summary>Reading the standard references</summary>
            <p>
              {{ standardTitle }} identifies the complete standard and its 2015
              edition. ANSI is the
              <a href="#glossary/ansi">American National Standards Institute</a
              >; ISA is the
              <a href="#glossary/isa">International Society of Automation</a>. A
              clause is a numbered section within the standard. The symbol §
              means “section”: § 4.2.3 points to clause 4.2.3, not a different
              document.
            </p>
            <p>
              A clause reference tells you where to look. Read its wording and
              the basis label to distinguish a requirement, recommendation,
              definition or applied example.
            </p>
            <a href="#glossary/standard-and-clause-references"
              >Standard and clause references in the glossary</a
            >
          </details>
          <section
            v-for="(section, sectionIndex) in lesson.sections"
            :key="section.title"
          >
            <h3>{{ section.title }}</h3>
            <p>
              <LearningText :segments="lessonText.sections[sectionIndex]!" />
            </p>
          </section>
          <LessonCards
            v-if="lesson.cards"
            :cards="lesson.cards"
            :annotations="lessonText.cards"
          />
          <div class="lesson-note">
            <span class="eyebrow">IN A BUILDING</span>
            <p><LearningText :segments="lessonText.example" /></p>
          </div>
          <div class="exercise">
            <h3>Try it with your team</h3>
            <p><LearningText :segments="lessonText.exercise" /></p>
          </div>
          <p class="takeaway">
            <LearningText :segments="lessonText.takeaway" />
          </p>

          <p class="source">
            {{ standardTitle }} · Clauses {{ lesson.clauses }}<br />{{
              lesson.basis
            }}
          </p>
          <div class="actions">
            <button
              :aria-pressed="completed.includes(lesson.id)"
              @click="markComplete"
            >
              {{
                completed.includes(lesson.id)
                  ? "Marked complete"
                  : "Mark lesson complete"
              }}</button
            ><button
              v-if="lessons.indexOf(lesson) < lessons.length - 1"
              class="primary"
              @click="selectLesson(lessons[lessons.indexOf(lesson) + 1]!.id)"
            >
              Next lesson</button
            ><a v-else class="primary button" href="#quiz"
              >Practice with the quiz</a
            >
          </div>
        </article>
      </section>
    </template>
    <DesignLab v-else-if="page === 'lab'" />
    <template v-else-if="page === 'glossary'"
      ><section class="page-heading">
        <span class="eyebrow">REFERENCE / GLOSSARY</span>
        <h1>A shared language for design.</h1>
        <p>
          Plain-language explanations with source locators. These are original
          summaries, not quoted definitions.
        </p>
      </section>
      <label class="field search-field"
        >Find a term<input
          v-model="search"
          @input="glossarySelection = ''"
          type="search"
          placeholder="Try salience, faceplate, or validation"
      /></label>
      <p role="status" class="muted">
        {{ filteredGlossary.length }}
        {{ filteredGlossary.length === 1 ? "term" : "terms" }}
      </p>
      <a v-if="glossarySelection" href="#glossary">All glossary terms</a>
      <dl class="glossary-grid">
        <div
          v-for="item in filteredGlossary"
          :id="`glossary-${glossarySlug(item[0]!)}`"
          :key="item[0]"
          class="panel"
          tabindex="-1"
        >
          <dt>{{ item[0] }}</dt>
          <dd>
            {{ item[1] }}<span class="source">{{ item[2] }}</span>
          </dd>
        </div>
      </dl>
      <p v-if="!filteredGlossary.length">
        No matching terms. Try a shorter search.
      </p></template
    >
    <template v-else-if="page === 'review'"
      ><section class="page-heading">
        <span class="eyebrow">TAKE IT TO YOUR PROJECT</span>
        <h1>Review the work, together.</h1>
        <p>
          A discussion checklist for a design review. Check marks are temporary
          for this visit. This is a learning aid, not an ISA compliance
          assessment.
        </p>
        <button class="primary" @click="printChecklist">
          Print review checklist
        </button>
      </section>
      <section class="panel checklist">
        <div class="section-top">
          <h2>HMI design review</h2>
          <span>{{ checks.length }} / {{ checklist.length }} reviewed</span>
        </div>
        <label v-for="item in checklist" :key="item.title" class="check-item"
          ><input v-model="checks" type="checkbox" :value="item.title" /><span
            ><strong>{{ item.title }}</strong
            ><span>{{ item.text }}</span
            ><small class="source">§ {{ item.clause }}</small></span
          ></label
        >
      </section>
      <section class="panel review-task">
        <h2>Record an acceptance task</h2>
        <p>
          For each critical task, record: starting condition; user role;
          information needed; expected action; acceptance criterion; observed
          result; deficiency owner; and retest evidence.
        </p>
        <p class="muted">
          Example: With AHU-01 supply temperature rising and cooling demand
          high, can an operator locate the abnormality and identify the evidence
          needed to investigate it? Set performance criteria from your
          facility’s actual requirements.
        </p>
      </section></template
    >
    <KeepAlive
      ><QuizPage v-if="page === 'quiz'" @lesson="openLesson"
    /></KeepAlive>
  </main>
  <footer>
    <div>
      <strong>HMI PRIMER <span>by ACE IoT</span></strong>
      <p>
        Original learning material based on {{ standardTitle }}. Building
        examples are illustrative. The standard governs; this resource does not
        certify conformity.
      </p>
    </div>
    <a :href="standardUrl" target="_blank" rel="noopener"
      >About the ISA-101 series</a
    >
    <p class="footer-note">
      Lesson and quiz progress save in this browser. When configured, completed
      quiz results are submitted with your consent. The licensed standard is not
      distributed with this app.
    </p>
  </footer>
</template>
