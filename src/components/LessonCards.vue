<script setup lang="ts">
import LearningText from "./LearningText.vue";
import type { LearningSegment } from "../lib/learning-terms";
import type { Lesson } from "../data/lessons";
defineProps<{
  cards: NonNullable<Lesson["cards"]>;
  annotations?: LearningSegment[][][];
}>();
</script>
<template>
  <section
    v-for="(card, cardIndex) in cards"
    :key="card.title"
    class="lesson-note requirement-card"
  >
    <h3>{{ card.title }}</h3>
    <ol>
      <li v-for="(item, itemIndex) in card.items" :key="item">
        <LearningText
          v-if="annotations?.[cardIndex]?.[itemIndex]"
          :segments="annotations[cardIndex]![itemIndex]!"
        /><template v-else>{{ item }}</template>
      </li>
    </ol>
    <p class="source">§ {{ card.clause }} · {{ card.basis }}</p>
  </section>
</template>
