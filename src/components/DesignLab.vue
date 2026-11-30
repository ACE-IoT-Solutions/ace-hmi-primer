<script setup lang="ts">
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from "vue";
import { labScenarios } from "../data/lab-scenarios";
import { buildingCases, type BuildingPoint } from "../lib/building-hierarchy";
import { acknowledgeAlarm, type Scenario, type WriteState } from "../lib/lab";
import {
  labExamples,
  labPresentations,
  type LabPresentation,
} from "../lib/lab-presentation";
import { provideTemperatureUnits } from "../lib/units";
import OperatorWorkstation from "./OperatorWorkstation.vue";
import BuildingOverview from "./BuildingOverview.vue";
import BuildingOperation from "./BuildingOperation.vue";
import BuildingEquipmentDetail from "./BuildingEquipmentDetail.vue";
import AnimatedAhu from "./AnimatedAhu.vue";
import ContextualAhu from "./ContextualAhu.vue";
import ShinyCampusExample from "./ShinyCampusExample.vue";
import ShinyCoilExample from "./ShinyCoilExample.vue";
import LabPointExample from "./LabPointExample.vue";
import LabActionsExample from "./LabActionsExample.vue";
const units = provideTemperatureUnits();
const presentation = ref<LabPresentation>("default");
const scenario = ref<Scenario>("valve-stuck"),
  target = ref(16),
  point = ref<BuildingPoint>("valvePosition");
const acknowledged = ref<string[]>([]);
const writeState = ref<WriteState>({
  phase: "idle",
  message: "No write requested.",
});
const paused = ref(false),
  reducedMotion = ref(false),
  grayscale = ref(false);
const toolbar = ref<HTMLElement | null>(null);
let motionPreference: MediaQueryList | undefined;
const syncMotion = () => {
  reducedMotion.value = motionPreference?.matches ?? false;
};
onMounted(() => {
  motionPreference = matchMedia("(prefers-reduced-motion: reduce)");
  syncMotion();
  motionPreference.addEventListener("change", syncMotion);
});
onUnmounted(() => motionPreference?.removeEventListener("change", syncMotion));
watch(scenario, () => {
  writeState.value = { phase: "idle", message: "No write requested." };
});
const snapshot = computed(() => {
  const base = labScenarios[scenario.value];
  return {
    ...base,
    writeState: writeState.value,
    alarms: acknowledged.value.reduce(
      (alarms, id) => acknowledgeAlarm(alarms, id),
      base.alarms,
    ),
  };
});
const motionPaused = computed(
  () => paused.value || reducedMotion.value || presentation.value === "good",
);
async function choosePresentation(value: LabPresentation) {
  const edge = toolbar.value?.getBoundingClientRect().bottom ?? 0;
  const current = Array.from(
    document.querySelectorAll<HTMLElement>(".lab-example"),
  ).find(
    (el) =>
      el.getBoundingClientRect().top <= edge + 30 &&
      el.getBoundingClientRect().bottom > edge + 30,
  );
  const before = current?.getBoundingClientRect().top;
  presentation.value = value;
  await nextTick();
  if (current && before !== undefined)
    window.scrollBy({
      top: current.getBoundingClientRect().top - before,
      behavior: "instant",
    });
}
async function jump(id: string, selectedPoint?: BuildingPoint) {
  if (selectedPoint) point.value = selectedPoint;
  await nextTick();
  const heading = document.getElementById(`lab-title-${id}`);
  heading?.focus({ preventScroll: true });
  document
    .getElementById(`lab-${id}`)
    ?.scrollIntoView({ block: "start", behavior: "instant" });
}
</script>
<template>
  <section class="page-heading">
    <span class="eyebrow">Explore / Design lab</span>
    <h1>Same process. Three graphic approaches.</h1>
    <p>
      Scroll through five real-world building graphic examples. Choose one
      presentation for the whole page: bad but shiny, plain and clear, or a
      compromise with shine and operating context.
    </p>
    <p class="muted">
      Original simulated workstation examples. The presentation changes; the
      process readings do not. “Good” illustrates ISA-101 principles, not a
      certification of compliance.
    </p>
  </section>
  <div ref="toolbar" class="lab-presentation-toolbar">
    <fieldset class="lab-global-presentations">
      <legend>Presentation for all examples</legend>
      <label
        v-for="option in labPresentations"
        :key="option.id"
        :class="{ selected: presentation === option.id }"
        ><input
          type="radio"
          name="lab-presentation"
          :value="option.id"
          :checked="presentation === option.id"
          @change="choosePresentation(option.id)"
        /><span
          ><strong>{{ option.label }}</strong
          ><small>{{ option.description }}</small></span
        ></label
      >
    </fieldset>
  </div>
  <div class="lab-common-controls">
    <label
      >Process condition<select v-model="scenario">
        <option v-for="[id, label] in buildingCases" :key="id" :value="id">
          {{ label }}
        </option>
      </select></label
    ><label
      >Temperature units<select v-model="units.unit.value">
        <option value="C">°C</option>
        <option value="F">°F</option>
      </select></label
    ><button
      :disabled="reducedMotion || presentation === 'good'"
      :aria-pressed="motionPaused"
      @click="paused = !paused"
    >
      {{
        motionPaused
          ? "Play decorative animation"
          : "Pause decorative animation"
      }}</button
    ><label class="lab-grayscale"
      ><input v-model="grayscale" type="checkbox" /> Grayscale</label
    >
  </div>
  <nav class="lab-section-links" aria-label="Graphic examples">
    <button
      v-for="(example, index) in labExamples"
      :key="example.id"
      @click="jump(example.id)"
    >
      {{ index + 1 }} · {{ example.label }}
    </button>
  </nav>
  <div class="lab-scroll-examples">
    <section
      v-for="(example, index) in labExamples"
      :id="`lab-${example.id}`"
      :key="example.id"
      class="lab-example"
      :aria-labelledby="`lab-title-${example.id}`"
      :data-presentation="presentation"
    >
      <header class="lab-example-heading">
        <span class="eyebrow"
          >EXAMPLE {{ String(index + 1).padStart(2, "0") }} · LEVEL
          {{ example.level }}</span
        >
        <h2 :id="`lab-title-${example.id}`" tabindex="-1">
          {{ example.title }}
        </h2>
        <p>{{ example.context }}</p>
      </header>
      <OperatorWorkstation
        :snapshot="snapshot"
        :target="target"
        :level="example.level"
        assignment="campus"
        :navigation="false"
        :presentation="presentation"
        :display-title="example.context"
        :class="{ 'lab-grayscale-view': grayscale }"
      >
        <template v-if="example.id === 'overview'"
          ><BuildingOverview
            v-if="presentation === 'good'"
            :snapshot="snapshot"
            :target="target"
            assignment="campus"
            @investigate="jump('ahu')" /><ShinyCampusExample
            v-else
            :snapshot="snapshot"
            :target="target"
            :context="presentation === 'compromise'"
            @investigate="jump('ahu')"
        /></template>
        <template v-else-if="example.id === 'ahu'"
          ><BuildingOperation
            v-if="presentation === 'good'"
            :snapshot="snapshot"
            :target="target"
            @detail="jump('coil')"
            @inspect="jump('point', $event)"
            @control="jump('actions')" /><AnimatedAhu
            v-else-if="presentation === 'default'"
            :snapshot="snapshot"
            :paused="motionPaused" /><ContextualAhu
            v-else
            :snapshot="snapshot"
            :target="target"
            :paused="motionPaused"
        /></template>
        <template v-else-if="example.id === 'coil'"
          ><BuildingEquipmentDetail
            v-if="presentation === 'good'"
            :snapshot="snapshot"
            @inspect="jump('point', $event)" /><ShinyCoilExample
            v-else
            :snapshot="snapshot"
            :context="presentation === 'compromise'"
            @inspect="jump('point', $event)"
        /></template>
        <LabPointExample
          v-else-if="example.id === 'point'"
          v-model:point="point"
          :snapshot="snapshot"
          :presentation="presentation"
        />
        <LabActionsExample
          v-else
          :key="scenario"
          v-model:target="target"
          :snapshot="snapshot"
          :presentation="presentation"
          @state="writeState = $event"
          @acknowledge="(id) => acknowledged.push(id)"
        />
      </OperatorWorkstation>
      <div class="lab-example-explainer">
        <strong
          >{{
            labPresentations.find((option) => option.id === presentation)!.label
          }}
          · what to notice</strong
        >
        <p>{{ example.notes[presentation] }}</p>
      </div>
    </section>
  </div>
  <section class="panel lab-takeaway">
    <h2>Compare the operating task, then choose the graphic.</h2>
    <p>
      Can you find the deviation, separate a command from proof, judge data
      quality, trace a shared utility, and verify an entered change? Those are
      the tests to apply to your own graphics.
    </p>
    <p class="source">
      § 5.1.4; 5.2.1.2; 6.3.1–6.3.4; 7.2.1–7.2.2 · Original ACE building
      examples. Scenarios, bindings, ranges and priorities are illustrative. A
      3D model may support spatial or maintenance tasks; this lab compares
      operating evidence. The licensed standard is not reproduced.
    </p>
  </section>
</template>
<style src="../scrolling-lab.css"></style>
