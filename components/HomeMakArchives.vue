<script lang="ts">
const PATTERNS = {
  "mom-filet-crochet": {
    title: "MOM filet crochet stitch grid",
    img: "https://makarchives.s3.us-east-2.amazonaws.com/assets/mom-filet-crochet-pixel-grid-graphic.svg",
    url: "https://www.makarchives.com/patterns/mom-photostrip-holder-filet-crochet"
  },
  "horse-stitch-pattern": {
    title: "horse stitch stitch grid",
    img: "https://makarchives.s3.us-east-2.amazonaws.com/assets/horse-stitch-pattern-graphic.svg",
    url: "https://www.makarchives.com/patterns/horse-stitch-grid"
  },
  "tie-front-triangle-bikini-top": {
    title: "tie-front triangle bikini top crochet pattern",
    img: "https://makarchives.s3.us-east-2.amazonaws.com/assets/tie-front-triangle-bikini-top-graphic.svg",
    url: "https://www.makarchives.com/patterns/tie-front-triangle-bikini-top"
  },
  "pleated-mini-skirt": {
    title: "pleated mini skirt crochet pattern",
    img: "https://makarchives.s3.us-east-2.amazonaws.com/assets/pleated-mini-skirt-graphic.svg",
    url: "https://www.makarchives.com/patterns/pleated-mini-skirt"
  },
}

export default {
  data: () => ({
    patterns: PATTERNS,
  })
}
</script>

<template>
  <div class="mak-archives">
    <HomeSectionHeader>
      ✶✶✶<br/>Do you like to <span style="color: var(--magenta)">knit</span>, <span style="color: var(--magenta)">crochet</span>, or <span style="color: var(--magenta)">stitch</span> ?
    </HomeSectionHeader>
    <ol class="mak-archives__patterns">
      <li v-for="pattern in patterns" :key="pattern.url">
        <a class="mak-archives__pattern" :href="pattern.url" target="_blank" rel="noopener noreferrer">
          <img class="mak-archives__pattern-image" :src="pattern.img" width="200" />
          <p class="mak-archives__pattern-title"> {{ pattern.title }}</p>
          <span class="mak-archives__pattern-arrow" aria-hidden="true">→</span>
        </a>
      </li>
    </ol>
    <HomeSectionLink>
      View the patterns at <a href="https://www.makarchives.com">www.makarchives.com</a>
    </HomeSectionLink>
  </div>
</template>

<style lang="css" scoped>
.mak-archives__patterns {
  width: 100%;
  margin: 0;
  padding: 0;
  list-style-type: none;
  border-top: 1px solid var(--purple);
  border-bottom: 1px solid var(--purple);
}

.mak-archives__pattern {
  position: relative;
  isolation: isolate;
  display: flex;
  align-items: center;
  gap: var(--space-1);
  margin: 0;
  padding: 0 var(--space-2);
  width: 100%;
  height: 200px;
  border-top: 1px solid var(--purple);
  border-bottom: 1px solid var(--purple);
  text-decoration: none;
  background: var(--white);

  &::before {
    content: '';
    position: absolute;
    inset: 0;
    z-index: -1;
    background: var(--light-pink);
    transform: scaleX(0);
    transform-origin: right;
    transition: transform 1s cubic-bezier(0.65, 0, 0.35, 1);
  }

  &:hover::before,
  &:focus-visible::before {
    transform: scaleX(1);
    transform-origin: left;
  }

  &:hover .mak-archives__pattern-arrow,
  &:focus-visible .mak-archives__pattern-arrow {
    opacity: 1;
    transform: translateX(0);
  }
}

.mak-archives__pattern-image {
  width: 200px;
  height: auto;
}

.mak-archives__pattern-title {
  font-family: var(--font-syne);
  font-size: var(--text-lg);
  color: var(--purple);
}

.mak-archives__pattern-arrow {
  margin-left: auto;
  align-self: center;
  font-family: var(--font-syne);
  font-size: var(--text-lg);
  line-height: 1;
  color: var(--purple);
  opacity: 0;
  transform: translateX(-12px);
  transition:
    opacity 0.3s ease,
    transform 0.4s cubic-bezier(0.65, 0, 0.35, 1);
}

@media only screen and (max-width: 768px) {
  .mak-archives__pattern {
    padding: 0 var(--space-1);
  }

  .mak-archives__pattern-image {
    width: 100px;
    height: auto;
  }

  .mak-archives__pattern-title,
  .mak-archives__pattern-arrow {
    font-size: var(--text-md);
  }
}

@media only screen and (max-width: 480px) {
  .mak-archives__pattern {
    padding: 0 var(--space-1);
    min-height: 75px;
  }

  .mak-archives__pattern-image {
    width: 75px;
    height: auto;
  }

  .mak-archives__pattern-title,
  .mak-archives__pattern-arrow {
    font-size: var(--text-sm);
  }
}
</style>