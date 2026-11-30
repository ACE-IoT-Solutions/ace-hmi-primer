<script setup lang="ts">
import { glossarySlug, type LearningSegment } from "../lib/learning-terms";
defineProps<{ segments: LearningSegment[] }>();
</script>
<template>
  <span
    ><template v-for="(part, index) in segments" :key="index"
      ><a
        v-if="part.term"
        class="learning-term"
        :href="`#glossary/${glossarySlug(part.term)}`"
        :title="`Glossary: ${part.term}`"
        >{{ part.text }}</a
      ><template v-else>{{ part.text }}</template></template
    ></span
  >
</template>
<style scoped>
.learning-term {
  text-decoration-style: dotted;
  text-underline-offset: 0.2em;
}
</style>
