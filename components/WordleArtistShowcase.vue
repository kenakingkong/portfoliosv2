<!-- components/ArtistShowcase.vue -->
<script setup lang="ts">
import type { ArtistEntry } from "~/data/artists";

defineProps<{ artist: ArtistEntry }>();
</script>

<template>
  <figure class="showcase animate-fade-in">
    <img v-if="artist.imageUrl" :src="artist.imageUrl" :alt="`${artist.work} by ${artist.fullName}`"
      class="showcase__image" loading="lazy" />

    <figcaption class="label">
      <p class="label__work">
        <em>{{ artist.work }}</em>, {{ artist.date }}
      </p>
      <p class="label__artist">{{ artist.fullName }}, {{ artist.years }}</p>
      <!-- <p class="label__blurb">{{ artist.blurb }}</p> -->
      <!-- <p class="label__collection">{{ artist.collection }}</p> -->
      <p class="label__credit">
        {{ artist.credit }}
        <a v-if="artist.commonsFilePage" :href="artist.commonsFilePage" target="_blank" rel="noopener noreferrer">
          Source
        </a>
      </p>
    </figcaption>
  </figure>
</template>

<style scoped>
.showcase {
  display: flex;
  gap: var(--space-2);
  align-items: center;
  margin: 0;
}

.showcase__image {
  display: block;
  width: 100%;
  height: auto;
  max-width: 300px;
  max-height: 300px;
  object-fit: contain;
}

.label {
  max-width: 500px;
  margin: 0;
  padding: var(--space-1);
  background: var(--white);
  color: var(--black);

  display: flex;
  flex-direction: column;
  gap: var(--space-1);
}

.label__work,
.label__artist,
.label__blurb,
.label__collection,
.label__credit {
  margin: 0;
  padding: 0;
}

.label__work {
  font-family: var(--font-space);
  font-size: var(--text-xs);
}

.label__artist {
  font-family: var(--font-syne);
  font-size: var(--text-xs);
}

.label__blurb {
  font-family: var(--font-sans);
  font-size: var(--text-xs);
}

.label__collection {
  font-family: var(--font-mono);
  font-size: var(--text-xs);
  color: var(--purple);
}

.label__credit {
  font-family: var(--font-mono);
  font-size: var(--text-xxs);
  color: var(--purple);
}

.label__credit a {
  color: inherit;
  text-decoration: underline;
}

@media only screen and (max-width: 600px) {
  .showcase {
    flex-direction: column;
    align-items: flex-start;
    gap: var(--space-1);
  }

  .label {
    padding: 0;
    gap: calc(var(--space-1)/2);
  }
}
</style>