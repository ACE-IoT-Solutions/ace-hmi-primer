<script setup lang="ts">
import { computed } from "vue";
import type { LabSnapshot } from "../lib/lab";
import type { LabPresentation } from "../lib/lab-presentation";
import { pointDiagnostic, type BuildingPoint } from "../lib/building-hierarchy";
import { valveDiagnostic, waterDiagnostic } from "../lib/coil-diagnostics";
import { useTemperatureUnits } from "../lib/units";
import BuildingPointDiagnostics from "./BuildingPointDiagnostics.vue";
const props = defineProps<{
  snapshot: LabSnapshot;
  presentation: LabPresentation;
}>();
const point = defineModel<BuildingPoint>("point", { required: true });
const units = useTemperatureUnits();
const diagnostic = computed(() => pointDiagnostic(props.snapshot, point.value));
const value = computed(() =>
  diagnostic.value.value === null
    ? "—"
    : point.value === "valvePosition"
      ? `${diagnostic.value.value}%`
      : units.temperature(diagnostic.value.value),
);
const attention = computed(
  () =>
    !diagnostic.value.current ||
    (point.value === "valvePosition" &&
      valveDiagnostic(props.snapshot).mismatch) ||
    (point.value === "enteringWater" && waterDiagnostic(props.snapshot).warm),
);
const percent = computed(() =>
  diagnostic.value.value === null
    ? 0
    : Math.max(
        0,
        Math.min(
          100,
          ((diagnostic.value.value - diagnostic.value.range[0]!) /
            (diagnostic.value.range[1]! - diagnostic.value.range[0]!)) *
            100,
        ),
      ),
);
</script>
<template>
  <div class="lab-point-example" :class="`point-${presentation}`">
    <div v-if="presentation !== 'good'" class="point-gauge-panel">
      <span>{{
        presentation === "default" ? diagnostic.binding : diagnostic.name
      }}</span>
      <div
        class="point-gauge"
        :style="{
          '--gauge-value': `${percent}%`,
          '--gauge-color':
            presentation === 'default'
              ? '#7cf4e4'
              : attention
                ? '#efba76'
                : '#9ecbe3',
        }"
      >
        <strong>{{ value }}</strong>
      </div>
      <span v-if="presentation === 'default'"
        >PRECISION GRAPHICS / POINT VALUE</span
      >
      <template v-else
        ><strong
          >{{ diagnostic.quality.toUpperCase() }} · SAMPLE AGE
          {{ diagnostic.ageSeconds }} s</strong
        >
        <p>
          {{
            diagnostic.current
              ? diagnostic.source
              : "Retained / unverified · current value unknown"
          }}
        </p>
        <p v-if="point === 'valvePosition'">
          Effective command {{ snapshot.valveCommand }}% / independent feedback
          {{ snapshot.valvePosition ?? "—" }}%
        </p></template
      >
    </div>
    <BuildingPointDiagnostics
      v-if="presentation !== 'default'"
      v-model:point="point"
      :snapshot="snapshot"
      embedded
    />
    <p v-else class="gauge-caption">
      Selected channel {{ diagnostic.binding }} · gauge color is decorative
    </p>
  </div>
</template>
<style scoped>
.lab-point-example {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: 1rem;
  align-items: start;
}
.point-default {
  display: block;
  background: radial-gradient(ellipse at top, #174d77, #0d172c);
  color: #e6f8ff;
  padding: 1.5rem;
}
.point-good {
  display: flex;
  justify-content: center;
}
.point-compromise {
  background: linear-gradient(130deg, #0b2139, #244c74);
  padding: 1rem;
  color: #e6f8ff;
}
.point-gauge-panel {
  padding: 1.5rem;
  display: grid;
  justify-items: center;
  gap: 1rem;
  text-align: center;
}
.point-gauge {
  --gauge-value: 5%;
  width: min(260px, 100%);
  aspect-ratio: 1;
  border-radius: 50%;
  padding: 20px;
  background: conic-gradient(
    from 230deg,
    var(--gauge-color, #7cf4e4) var(--gauge-value),
    #253b59 0
  );
  box-shadow:
    0 0 30px #2de3ff4a,
    inset 0 0 15px #b5e8ff;
  display: grid;
  place-items: center;
}
.point-gauge strong {
  width: 100%;
  height: 100%;
  border-radius: 50%;
  background: radial-gradient(circle at 35% 30%, #3c6891, #09162a);
  display: grid;
  place-items: center;
  font-size: 2.3rem;
  color: #ddfaff;
}
.point-gauge-panel > span {
  font-size: 0.8rem;
  letter-spacing: 0.05em;
}
.point-gauge-panel p {
  font-size: 0.9rem;
}
.gauge-caption {
  text-align: center;
  font-size: 0.8rem;
}
.point-compromise :deep(.building-point) {
  color: #29363e;
}
@media (max-width: 720px) {
  .lab-point-example {
    grid-template-columns: 1fr;
  }
  .point-compromise {
    padding: 0.7rem;
  }
}
</style>
