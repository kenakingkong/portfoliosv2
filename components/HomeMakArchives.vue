<script lang="ts">
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);


const IMAGE_MAP = {
  "mom-filet-crochet": {
    title: "MOM filet crochet",
    img: "https://makarchives.s3.us-east-2.amazonaws.com/assets/mom-filet-crochet-pixel-grid-graphic.svg",
    url: "https://www.makarchives.com/patterns/mom-photostrip-holder-filet-crochet"
  },
  "horse-stitch-pattern": {
    title: "horse stitch grid",
    img: "https://makarchives.s3.us-east-2.amazonaws.com/assets/horse-stitch-pattern-graphic.svg",
    url: "https://www.makarchives.com/patterns/horse-stitch-grid"
  },
  "tie-front-triangle-bikini-top": {
    title: "tie-front triangle bikini top",
    img: "https://makarchives.s3.us-east-2.amazonaws.com/assets/tie-front-triangle-bikini-top-graphic.svg",
    url: "https://www.makarchives.com/patterns/tie-front-triangle-bikini-top"
  },
  "pleated-mini-skirt": {
    title: "pleated mini skirt",
    img: "https://makarchives.s3.us-east-2.amazonaws.com/assets/pleated-mini-skirt-graphic.svg",
    url: "https://www.makarchives.com/patterns/pleated-mini-skirt"
  },
}

export default {
  data: () => ({
    images: IMAGE_MAP,
    animations: [] as GSAPTween[],
    onPointerMove: null as ((e: MouseEvent) => void) | null,
    onPointerLeave: null as (() => void) | null,
  }),
  mounted() {
    const items = [
      this.$refs.topLeftImage,
      this.$refs.topRightImage,
      this.$refs.bottomLeftImage,
      this.$refs.bottomRightImage,
    ] as HTMLElement[];

    gsap.set(items, { y: 100, opacity: 0 });

    this.animations = items.map((item, i) =>
      gsap.to(item, {
        y: 0,
        opacity: 1,
        duration: 0.8 + (i % 3) * 0.15,
        ease: "power2.out",
        scrollTrigger: {
          trigger: item,
          start: "top bottom",
          toggleActions: "play none none none",
        },
        onComplete: () => {
          // gentle, endless float; varied per image so they don't move in sync
          this.animations.push(
            gsap.to(item, {
              y: -12 - (i % 2) * 6,
              rotation: i % 2 ? 1.5 : -1.5,
              duration: 2.4 + i * 0.35,
              ease: "sine.inOut",
              yoyo: true,
              repeat: -1,
            })
          );
        },
      })
    );

    this.setupRepel();
  },
  unmounted() {
    this.animations.forEach((animation) => animation.kill());
    if (this.onPointerMove) window.removeEventListener("mousemove", this.onPointerMove);
    if (this.onPointerLeave) document.documentElement.removeEventListener("mouseleave", this.onPointerLeave);
  },
  methods: {
    // nudge each image gently away from the cursor when it comes close,
    // easing back to rest once the cursor moves off
    setupRepel() {
      const RADIUS = 260; // px from image center where the push starts
      const MAX_PUSH = 22; // px at the closest point

      const wrappers = [
        this.$refs.topLeft,
        this.$refs.topRight,
        this.$refs.bottomLeft,
        this.$refs.bottomRight,
      ] as HTMLElement[];

      const movers = wrappers.map((el) => ({
        el,
        x: gsap.quickTo(el, "x", { duration: 1.2, ease: "power3.out" }),
        y: gsap.quickTo(el, "y", { duration: 1.2, ease: "power3.out" }),
      }));

      this.onPointerMove = (e: MouseEvent) => {
        movers.forEach(({ el, x, y }) => {
          const rect = el.getBoundingClientRect();
          // measure from the resting center, not the already-pushed one
          const cx = rect.left + rect.width / 2 - (gsap.getProperty(el, "x") as number);
          const cy = rect.top + rect.height / 2 - (gsap.getProperty(el, "y") as number);
          const dx = cx - e.clientX;
          const dy = cy - e.clientY;
          const dist = Math.hypot(dx, dy) || 1;

          if (dist > RADIUS) {
            x(0);
            y(0);
            return;
          }

          const strength = 1 - dist / RADIUS;
          const push = MAX_PUSH * strength * strength;
          x((dx / dist) * push);
          y((dy / dist) * push);
        });
      };

      this.onPointerLeave = () => movers.forEach(({ x, y }) => { x(0); y(0); });

      window.addEventListener("mousemove", this.onPointerMove, { passive: true });
      document.documentElement.addEventListener("mouseleave", this.onPointerLeave);
    },
  },
}
</script>

<template>
  <div class="mak-archives">
    <a ref="topLeft" :href="images['mom-filet-crochet'].url"
      :title="`${images['mom-filet-crochet'].title} - ${images['mom-filet-crochet'].url}`"
      class="mak-archives__image mak-archives__image--top-left">
      <img ref="topLeftImage" :src="images['mom-filet-crochet'].img" alt="mom filet crochet pixel grid graphic"
        width="225" />
    </a>
    <a ref="topRight" :href="images['horse-stitch-pattern'].url"
      :title="`${images['horse-stitch-pattern'].title} - ${images['horse-stitch-pattern'].url}`"
      class="mak-archives__image mak-archives__image--top-right">
      <img ref="topRightImage" :src="images['horse-stitch-pattern'].img" alt="horse stitch pattern graphic"
        width="225" />
    </a>
    <div class="mak-archives__header">
      <div class="mak-archives__header-content">
        <h2 class="mak-archives__title">_mak_archives</h2>
        <p class="mak-archives__description">CROCHET AND KNIT PATTERNS & TUTORIALS</p>
        <a class="mak-archives__link" href="https://www.makarchives.com" target="_blank"
          rel="noopener noreferrer">www.makarchives.com</a>
      </div>
    </div>
    <a ref="bottomLeft" :href="images['pleated-mini-skirt'].url"
      :title="`${images['pleated-mini-skirt'].title} - ${images['pleated-mini-skirt'].url}`"
      class="mak-archives__image mak-archives__image--bottom-left">
      <img ref="bottomLeftImage" :src="images['pleated-mini-skirt'].img" alt="pleated mini skirt graphic" width="225" />
    </a>
    <a ref="bottomRight" :href="images['tie-front-triangle-bikini-top'].url"
      :title="`${images['tie-front-triangle-bikini-top'].title} - ${images['tie-front-triangle-bikini-top'].url}`"
      class="mak-archives__image mak-archives__image--bottom-right">
      <img ref="bottomRightImage" :src="images['tie-front-triangle-bikini-top'].img"
        alt="tie front triangle bikini top graphic" width="225" />
    </a>
  </div>
</template>

<style lang="css" scoped>
.mak-archives {
  position: relative;
  width: 90vw;
  min-height: 90vh;
  margin: auto;
  padding: var(--space-4);
  display: flex;
  align-items: center;
  justify-content: center;
}

.mak-archives__header {
  width: auto;
  height: auto;
  display: flex;
  justify-content: center;
  align-content: center;
}

.mak-archives__header-content {
  text-align: center;
}

.mak-archives__title {
  font-family: var(--font-syne);
  font-weight: bold;
  font-size: var(--text-xl);
  color: #333D79;
}

.mak-archives__description {
  font-family: var(--font-mono);
  color: #333D79;
}

.mak-archives__link {
  width: 100%;
  margin: 0;
  padding: var(--space-2);
  font-family: var(--font-sans);
  font-weight: bold;
  font-size: var(--text-xs);
  line-height: 100%;
  letter-spacing: -5%;
  text-align: center;
  color: var(--purple);
}

.mak-archives__image {
  position: absolute;
  display: block;
}

.mak-archives__image img {
  display: block;
}

.mak-archives__image--top-left {
  top: var(--space-8);
  left: var(--space-8);
}

.mak-archives__image--top-right {
  top: var(--space-8);
  right: var(--space-8);
}

.mak-archives__image--bottom-left {
  bottom: var(--space-8);
  left: var(--space-8);
}

.mak-archives__image--bottom-right {
  bottom: var(--space-8);
  right: var(--space-8);
}

@media only screen and (max-width: 786px) {
  .mak-archives {
    min-height: 75vh;
  }

  .mak-archives__image img {
    max-width: 200px;
  }

  .mak-archives__image--top-left {
    top: var(--space-8);
    left: var(--space-4);
  }

  .mak-archives__image--top-right {
    top: var(--space-8);
    right: var(--space-4);
  }

  .mak-archives__image--bottom-left {
    bottom: var(--space-8);
    left: var(--space-4);
  }

  .mak-archives__image--bottom-right {
    bottom: var(--space-8);
    right: var(--space-4);
  }
}

@media only screen and (max-width: 480px) {
  .mak-archives__title {
    font-size: var(--text-lg);
  }

  .mak-archives__image img {
    max-width: 100px;
  }

  .mak-archives__image--top-left {
    top: var(--space-6);
    left: var(--space-1);
  }

  .mak-archives__image--top-right {
    top: var(--space-6);
    right: var(--space-1);
  }

  .mak-archives__image--bottom-left {
    bottom: var(--space-6);
    left: var(--space-1);
  }

  .mak-archives__image--bottom-right {
    bottom: var(--space-6);
    right: var(--space-1);
  }
}
</style>
