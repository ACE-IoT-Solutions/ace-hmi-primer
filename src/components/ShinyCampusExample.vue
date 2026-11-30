<script setup lang="ts">
import { computed, useId } from "vue";
import type { LabSnapshot } from "../lib/lab";
import { buildingCondition } from "../lib/building-hierarchy";
import { useTemperatureUnits } from "../lib/units";
const props = defineProps<{
  snapshot: LabSnapshot;
  target: number;
  context: boolean;
}>();
const emit = defineEmits<{ investigate: [] }>();
const units = useTemperatureUnits();
const id = useId().replace(/[^a-z0-9]/gi, "");
const condition = computed(() =>
  buildingCondition(props.snapshot, props.target),
);
</script>
<template>
  <div class="shiny-campus" :class="{ 'with-context': context }">
    <div
      class="shiny-plan-scroll"
      tabindex="0"
      aria-label="Three-dimensional campus graphic, scroll for full drawing"
    >
      <svg
        viewBox="0 0 1000 510"
        class="shiny-campus-art"
        role="group"
        aria-label="Illustrative isometric campus with West building, East building and chilled-water plant"
      >
        <defs>
          <linearGradient :id="`${id}roof`" x2="1" y2="1">
            <stop stop-color="#bdd8f4" />
            <stop offset=".5" stop-color="#628ac0" />
            <stop offset="1" stop-color="#203e70" />
          </linearGradient>
          <linearGradient :id="`${id}wall`">
            <stop stop-color="#345680" />
            <stop offset=".5" stop-color="#99b3d0" />
            <stop offset="1" stop-color="#183754" />
          </linearGradient>
          <radialGradient :id="`${id}bg`">
            <stop stop-color="#234969" />
            <stop offset="1" stop-color="#091725" />
          </radialGradient>
        </defs>
        <rect width="1000" height="510" :fill="`url(#${id}bg)`" />
        <path
          d="M50 345L520 115L965 345L505 540Z"
          fill="#1f3549"
          stroke="#4c7089"
        />
        <path
          d="M110 395L600 155M170 427L665 190M240 465L745 232M300 497L820 270M140 300L590 493M225 260L674 450M305 222L750 410M385 181L834 366"
          stroke="#46637b"
          opacity=".45"
        />
        <path
          d="M185 365L580 170M335 460L735 264"
          stroke="#0d1b2d"
          stroke-width="26"
        />
        <path
          d="M185 365L580 170M335 460L735 264"
          stroke="#8396ab"
          stroke-width="1"
          stroke-dasharray="10 10"
        />
        <g
          class="campus-building-link"
          role="button"
          tabindex="0"
          aria-label="View the AHU operating example"
          @click="emit('investigate')"
          @keydown.enter="emit('investigate')"
          @keydown.space.prevent="emit('investigate')"
        >
          <path
            d="M145 170L300 95L432 160L277 239Z"
            :fill="`url(#${id}roof)`"
          />
          <path d="M145 170L277 239V362L145 293Z" :fill="`url(#${id}wall)`" />
          <path d="M277 239L432 160V283L277 362Z" fill="#315582" />
          <path
            d="M156 201L265 258M156 230L265 287M156 260L265 317M291 260L415 198M291 290L415 228M291 321L415 258"
            stroke="#b4e6ff"
            stroke-width="9"
            opacity=".8"
          />
          <text x="170" y="160">WEST / AHU-01 ↗</text>
        </g>
        <path d="M560 142L687 80L825 146L697 210Z" :fill="`url(#${id}roof)`" />
        <path d="M560 142L697 210V301L560 235Z" :fill="`url(#${id}wall)`" />
        <path d="M697 210L825 146V237L697 301Z" fill="#315582" />
        <path
          d="M573 173L684 227M573 205L684 259M708 237L809 186M708 269L809 218"
          stroke="#8bf0ce"
          stroke-width="8"
        />
        <text x="592" y="140">EAST / AHU-02</text>
        <path d="M478 347L587 293L698 350L589 405Z" :fill="`url(#${id}roof)`" />
        <path d="M478 347L589 405V456L478 398Z" :fill="`url(#${id}wall)`" />
        <path d="M589 405L698 350V400L589 456Z" fill="#315582" />
        <text x="489" y="338">CENTRAL CHW</text>
        <path
          d="M512 370L353 290M651 375L755 282"
          stroke="#53d1ed"
          stroke-width="4"
          stroke-dasharray="10 6"
          fill="none"
        />
        <g v-if="!context">
          <rect
            x="35"
            y="32"
            width="250"
            height="76"
            rx="8"
            fill="#254f84"
            stroke="#78b6ff"
          />
          <text x="52" y="58">WEST SUPPLY</text>
          <text x="52" y="90" class="shiny-big">
            {{ units.temperature(snapshot.actual) }}
          </text>
          <rect
            x="720"
            y="31"
            width="250"
            height="76"
            rx="8"
            fill="#126a58"
            stroke="#73f1d1"
          />
          <text x="738" y="58">EAST SUPPLY</text>
          <text x="738" y="90" class="shiny-big">
            {{ units.temperature(16.3) }}
          </text>
        </g>
        <g v-else>
          <rect
            x="23"
            y="24"
            width="440"
            height="90"
            rx="6"
            fill="#142b42"
            stroke="#efbd78"
          />
          <text x="40" y="50">
            WEST / MEASURED SUPPLY {{ units.temperature(snapshot.actual) }}
          </text>
          <text x="40" y="76">
            TARGET {{ units.temperature(target) }} ·
            {{
              snapshot.stale
                ? "RETAINED / CURRENT UNKNOWN"
                : `DEVIATION ${units.delta(snapshot.actual - target)}`
            }}
          </text>
          <text x="40" y="100">
            {{ snapshot.points.supplyTemperature.quality.toUpperCase() }} ·
            FLOORS 1–2
          </text>
          <rect
            x="692"
            y="28"
            width="285"
            height="84"
            rx="6"
            fill="#142b42"
            stroke="#98c7dc"
          />
          <text x="709" y="54">EAST / REFERENCE SERVICE</text>
          <text x="709" y="80">
            {{ units.temperature(16.3) }} / target {{ units.temperature(16) }}
          </text>
        </g>
      </svg>
    </div>
    <div v-if="context" class="campus-context">
      <strong>{{ condition }}</strong
      ><span>Plant → West coil → supply air → Floors 1–2</span
      ><span
        >West entering water
        {{
          snapshot.enteringWater === null
            ? "unavailable"
            : units.temperature(snapshot.enteringWater)
        }}
        · {{ snapshot.points.enteringWater.quality }} · water flow not
        metered</span
      >
    </div>
    <p v-else class="shiny-caption">
      3D campus visualization · lines illustrate connections, not measured flow
    </p>
  </div>
</template>
<style scoped>
.shiny-campus {
  color: #e9f5ff;
  background: #0b1b2c;
}
.shiny-plan-scroll {
  overflow-x: auto;
}
.shiny-campus-art {
  display: block;
  width: 100%;
  min-width: 680px;
}
text {
  fill: #ecf6ff;
  font:
    650 16px "Source Sans 3",
    system-ui;
}
.shiny-big {
  font-size: 29px;
}
.campus-building-link {
  cursor: pointer;
}
.campus-building-link:focus {
  outline: 3px solid #b6e9ff;
}
.campus-context {
  display: grid;
  gap: 0.4rem;
  padding: 1rem;
  border-top: 1px solid #6f9ab4;
}
.campus-context strong {
  color: #ffd69b;
}
.shiny-caption {
  margin: 0;
  padding: 0.8rem 1rem;
  font-size: 12px;
  color: #c2d7e7;
}
</style>
