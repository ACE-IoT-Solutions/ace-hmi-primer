<script setup lang="ts">
import { computed, useId } from "vue";
import type { LabSnapshot } from "../lib/lab";
import type { BuildingPoint } from "../lib/building-hierarchy";
import {
  valveDiagnostic,
  valveTravelAllowance,
  waterDiagnostic,
} from "../lib/coil-diagnostics";
import { useTemperatureUnits } from "../lib/units";
const props = defineProps<{ snapshot: LabSnapshot; context: boolean }>();
const emit = defineEmits<{ inspect: [point: BuildingPoint] }>();
const units = useTemperatureUnits();
const id = useId().replace(/[^a-z0-9]/gi, "");
const valve = computed(() => valveDiagnostic(props.snapshot));
const water = computed(() => waterDiagnostic(props.snapshot));
</script>
<template>
  <div class="shiny-coil">
    <div
      class="coil-art-scroll"
      tabindex="0"
      aria-label="Cooling coil graphic, scroll for full drawing"
    >
      <svg
        viewBox="0 0 1000 510"
        role="group"
        aria-label="Three-dimensional cooling coil and control valve"
      >
        <defs>
          <linearGradient :id="`${id}pipe`" x2="0" y2="1">
            <stop stop-color="#57bdff" />
            <stop offset=".35" stop-color="#d9f5ff" />
            <stop offset=".6" stop-color="#237ab8" />
            <stop offset="1" stop-color="#0b3b72" />
          </linearGradient>
          <linearGradient :id="`${id}metal`">
            <stop stop-color="#4b6880" />
            <stop offset=".4" stop-color="#d7e7ef" />
            <stop offset="1" stop-color="#37556c" />
          </linearGradient>
        </defs>
        <rect width="1000" height="510" fill="#102439" />
        <path
          d="M100 210H435V360H105"
          :stroke="`url(#${id}pipe)`"
          stroke-width="26"
          fill="none"
        />
        <path
          d="M435 210H700V360H435"
          :stroke="`url(#${id}pipe)`"
          stroke-width="22"
          fill="none"
        />
        <path d="M468 181L500 158H701L669 181Z" fill="#abc5db" />
        <path d="M669 181L701 158V391L669 415Z" fill="#365c7b" />
        <rect
          x="468"
          y="181"
          width="201"
          height="234"
          :fill="`url(#${id}metal)`"
          stroke="#adc7d7"
        />
        <path
          v-for="i in 18"
          :key="i"
          :d="`M${477 + i * 10} 193V400`"
          stroke="#29495e"
          stroke-width="3"
        />
        <path
          d="M480 224H657M480 272H657M480 320H657M480 369H657"
          stroke="#9edcf6"
          stroke-width="6"
        />
        <g
          role="button"
          tabindex="0"
          aria-label="Inspect valve position in point example"
          @click="emit('inspect', 'valvePosition')"
          @keydown.enter="emit('inspect', 'valvePosition')"
          @keydown.space.prevent="emit('inspect', 'valvePosition')"
        >
          <path
            d="M300 210l-40-26v52Zm0 0l40-26v52Z"
            :fill="`url(#${id}metal)`"
            stroke="#d3e8f6"
          />
          <path d="M300 210V144" stroke="#bacfdf" stroke-width="12" />
          <rect
            x="260"
            y="105"
            width="81"
            height="46"
            rx="5"
            fill="#318dbe"
            stroke="#a5e2ff"
          />
          <text x="260" y="88">CLV-01 ↗</text>
        </g>
        <g v-if="!context">
          <rect
            x="45"
            y="35"
            width="190"
            height="92"
            rx="7"
            fill="#285085"
            stroke="#7db6f8"
          />
          <text x="60" y="64">VALVE COMMAND</text>
          <text x="60" y="104" class="big">{{ snapshot.valveCommand }}%</text>
          <text x="109" y="450">CHILLED WATER</text>
          <text x="510" y="451">COOLING COIL</text>
        </g>
        <g v-else>
          <rect
            x="25"
            y="25"
            width="390"
            height="78"
            rx="5"
            fill="#132c42"
            stroke="#efbd78"
          />
          <text x="41" y="51">
            EFFECTIVE COMMAND {{ snapshot.valveCommand }}% / POSITION
            {{ snapshot.valvePosition ?? "—" }}%
          </text>
          <text x="41" y="78">
            {{ snapshot.points.valvePosition.quality.toUpperCase() }} FEEDBACK ·
            {{ snapshot.points.valvePosition.ageSeconds ?? "—" }} s OLD
          </text>
          <rect
            x="618"
            y="25"
            width="358"
            height="88"
            rx="5"
            fill="#132c42"
            stroke="#8eb8cd"
          />
          <text x="634" y="51">
            ENTERING
            {{
              snapshot.enteringWater === null
                ? "—"
                : units.temperature(snapshot.enteringWater)
            }}
            / LEAVING
            {{
              snapshot.leavingWater === null
                ? "—"
                : units.temperature(snapshot.leavingWater)
            }}
          </text>
          <text x="634" y="78">
            WATER ΔT
            {{ water.delta === null ? "UNKNOWN" : units.delta(water.delta) }}
          </text>
          <text x="634" y="100">
            EWT {{ snapshot.points.enteringWater.quality.toUpperCase() }} / LWT
            {{ snapshot.points.leavingWater.quality.toUpperCase() }}
          </text>
          <text x="39" y="446">
            Command age {{ snapshot.valveCommandAgeSeconds }} s · allowance 120
            s
          </text>
          <text x="39" y="474">
            No water-flow sensor installed · ΔT does not prove flow
          </text>
        </g>
      </svg>
    </div>
    <div v-if="context" class="shiny-coil-context">
      <strong>{{ valve.label }}</strong
      ><span>{{ valve.detail }}</span
      ><span v-if="water.warm"
        >Entering water above example supply range · investigate upstream
        supply</span
      >
    </div>
    <p v-else>
      Illustrative coil and valve · blue pipework is artwork, not flow proof
    </p>
  </div>
</template>
<style scoped>
.shiny-coil {
  background: #102439;
  color: #e5f1f9;
}
.coil-art-scroll {
  overflow-x: auto;
}
svg {
  display: block;
  width: 100%;
  min-width: 740px;
}
text {
  fill: #eaf5fe;
  font:
    650 16px "Source Sans 3",
    system-ui;
}
.big {
  font-size: 36px;
}
g[role="button"] {
  cursor: pointer;
}
g[role="button"]:focus {
  outline: 3px solid #b6e9ff;
}
.shiny-coil-context {
  display: grid;
  gap: 0.4rem;
  padding: 1rem;
  border-top: 1px solid #6f9ab4;
}
.shiny-coil-context strong {
  color: #ffd69b;
}
p {
  padding: 0.8rem 1rem;
}
</style>
