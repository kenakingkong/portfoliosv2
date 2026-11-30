<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const images = [
  'https://d20vl58cxzmqvr.cloudfront.net/art/images/lg/perrito-800x1015.webp',
  'https://d20vl58cxzmqvr.cloudfront.net/art/images/md/cyrils_orange-300x364.webp',
  'https://d20vl58cxzmqvr.cloudfront.net/art/images/lg/rico-800x987.webp',
  'https://d20vl58cxzmqvr.cloudfront.net/art/images/lg/baby_pumpkin-1031x800.webp',
  'https://d20vl58cxzmqvr.cloudfront.net/art/images/lg/poncho_and_cnute-994x800.webp',
  'https://d20vl58cxzmqvr.cloudfront.net/art/images/lg/max-810x800.webp',
  'https://d20vl58cxzmqvr.cloudfront.net/art/images/lg/blobs-800x1042.webp',
  'https://d20vl58cxzmqvr.cloudfront.net/art/images/lg/evie-800x985.webp',
]

const gridRef = ref<HTMLElement | null>(null)
let ctx: gsap.Context

onMounted(() => {
  ctx = gsap.context(() => {
    gsap.fromTo(
      '.artwork__grid-item-image',
      { filter: 'blur(20px)' },
      {
        filter: 'blur(0px)',
        duration: 0.6,
        ease: 'power2.out',
        stagger: 0.3, // 300 ms between each image
        scrollTrigger: {
          trigger: gridRef.value,
          start: 'top 60%', // when the top of the grid hits 60% down the viewport
          once: true,       // play one time only
        },
      }
    )
  }, gridRef.value!)
})

onUnmounted(() => ctx?.revert())
</script>

<template>
  <div class="artwork">
    <HomeSectionHeader>
      ✶✶✶<br />Do you admire <span style="color: var(--magenta)">pet portraits</span> and <span
        style="color: var(--magenta)">still lifes</span>?
    </HomeSectionHeader>
    <div ref="gridRef" class="artwork__grid">
      <div v-for="src in images" :key="src" class="artwork__grid-item">
        <img class="artwork__grid-item-image" :src="src" />
      </div>
    </div>
    <HomeSectionLink>View the <a href="/art">full gallery</a>
    </HomeSectionLink>
  </div>
</template>

<style lang="css" scoped>
.artwork {
  width: 100%;
  height: 100%;
}

.artwork__grid {
  all: unset;
  display: grid;
  grid-template-columns: repeat(34, 1fr);
  grid-template-rows: repeat(21, 1fr);
}

.artwork__grid-item-image {
  width: 100%;
  height: 100%;
  object-fit: cover;

}

.artwork__grid-item {
  aspect-ratio: 1 / 1;
  background: var(--bg);
  grid-area: var(--ga);
  overflow: hidden;
  position: relative;

  &::after {
    aspect-ratio: 1 / 1;
    /* background-color: rgba(255, 255, 255, .3); */
    border-radius: 50%;
    content: '';
    display: block;
    inset: 0;
    position: absolute;
    scale: 2;
    translate: var(--tl);
  }

  &:nth-of-type(1) {
    /* --bg: #e47a2c; */
    --ga: 1 / 1 / 22 / 22;
    --tl: 50% 50%;
  }

  &:nth-of-type(2) {
    --bg: #baccc0;
    --ga: 1 / 22 / 23 / 35;
    --tl: -50% 50%;
  }

  &:nth-of-type(3) {
    --bg: #6c958f;
    --ga: 14 / 27 / 22 / 35;
    --tl: -50% -50%;
  }

  &:nth-of-type(4) {
    --bg: #40363f;
    --ga: 17 / 22 / 22 / 27;
    --tl: 50% -50%;
  }

  &:nth-of-type(5) {
    --bg: #d7a26c;
    --ga: 14 / 22 / 17 / 25;
    --tl: 50% 50%;
  }

  &:nth-of-type(6) {
    --bg: #ae4935;
    --ga: 14 / 25 / 17 / 27;
    --tl: -50% 50%;
  }

  &:nth-of-type(7) {
    --bg: #e47a2c;
    --ga: 16 / 26 / 17 / 27;
    --tl: -50% -50%;
  }

  &:nth-of-type(8) {
    --bg: #f7e6d4;
    --ga: 16 / 25 / 17 / 26;
    --tl: 50% -50%;
  }
}
</style>