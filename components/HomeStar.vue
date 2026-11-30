<script lang="ts">
import { ref } from "vue";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const TEXT = "✶ I'M A STARRRRRRR ✶";
// font-size multiplier for the first and last character
const MIN_SCALE = 1;
const MAX_SCALE = 3;
// how far the wave's phase travels over the whole scroll, in full periods —
// kept small so the coaster only shifts a little
const SCROLL_PERIODS = 0.5;
// how high each character hops on hover, as a fraction of --wave-amp
const HOP_HEIGHT = 0.6;
// delay between neighbouring characters starting their hop, in seconds
const HOP_STAGGER = 0.04;

export default {
  setup() {
    const content = ref<HTMLElement>()
    const chars = TEXT.split("").map((char, i, all) => {
      const t = i / (all.length - 1)
      return {
        char: char === " " ? " " : char,
        t,
        // ease-in so the growth picks up toward the end of the word
        scale: MIN_SCALE + (MAX_SCALE - MIN_SCALE) * Math.pow(t, 1.6),
      }
    })
    return { content, chars, text: TEXT }
  },
  data: () => ({
    trigger: null as ScrollTrigger | null,
    wave: { phase: 0 },
    hops: [] as { y: number }[],
    hopTween: null as GSAPTween | null,
    onEnter: null as (() => void) | null,
  }),
  mounted() {
    if (!this.content) return;

    const spans = Array.from(this.content.querySelectorAll<HTMLElement>(".star-char"));
    this.hops = spans.map(() => ({ y: 0 }));

    // one full sine period across the text makes the horizontal S; the phase
    // offset slides the characters along it like cars on a roller coaster
    const render = () => {
      spans.forEach((span, i) => {
        const wave = -Math.sin(2 * Math.PI * this.chars[i].t + this.wave.phase);
        const y = wave - this.hops[i].y * HOP_HEIGHT;
        span.style.setProperty("--wave-y", y.toFixed(4));
      });
    };
    render();

    // only ever move forward — scrolling back up leaves the wave where it is
    let maxProgress = 0;
    this.trigger = ScrollTrigger.create({
      trigger: this.content,
      start: "top bottom",
      end: "bottom top",
      onUpdate: (self) => {
        if (self.progress <= maxProgress) return;
        maxProgress = self.progress;
        gsap.to(this.wave, {
          phase: maxProgress * SCROLL_PERIODS * 2 * Math.PI,
          duration: 0.6,
          ease: "power2.out",
          overwrite: true,
          onUpdate: render,
        });
      },
    });

    // on hover a ripple runs left to right: each character hops up and settles
    // back down, a beat after its neighbour. a ripple already in flight is
    // left to finish rather than restarted
    this.onEnter = () => {
      if (this.hopTween?.isActive()) return;
      this.hopTween = gsap.to(this.hops, {
        y: 1,
        duration: 0.25,
        ease: "sine.inOut",
        stagger: { each: HOP_STAGGER, yoyo: true, repeat: 1 },
        onUpdate: render,
      });
    };
    this.content.addEventListener("mouseenter", this.onEnter);
  },
  unmounted() {
    if (this.trigger) this.trigger.kill()
    if (this.hopTween) this.hopTween.kill()
    if (this.content && this.onEnter) this.content.removeEventListener("mouseenter", this.onEnter)
    gsap.killTweensOf(this.wave)
  },
}
</script>

<template>
  <div class="star-section">
    <p class="star-text" ref="content" :aria-label="text">
      <span v-for="(c, i) in chars" :key="i" class="star-char" aria-hidden="true"
        :style="{ '--char-scale': c.scale }">{{ c.char }}</span>
    </p>
  </div>
</template>

<style lang="css">
.star-section {
  margin-top: var(--space-8);
  padding-top: var(--space-8);
  min-height: 75vh;
}

.star-text {
  --wave-amp: clamp(1rem, 4vw, 3rem);

  display: flex;
  align-items: baseline;
  justify-content: center;
  flex-wrap: nowrap;
  padding: calc(var(--wave-amp) * 1.5) var(--space-4);
  font-family: var(--font-space);
  font-size: var(--text-xl);
  white-space: nowrap;
}

.star-char {
  --char-scale: 1;
  --wave-y: 0;

  display: inline-block;
  font-size: calc(1em * var(--char-scale));
  transform: translateY(calc(var(--wave-y) * var(--wave-amp)));
  will-change: transform;
  color: var(--purple);
}

@media only screen and (max-width: 1032px) {
  .star-section {
    margin-top: var(--space-4);
    padding-top: var(--space-4);
    min-height: 50vh;
  }

  .star-text {
    font-size: var(--text-lg);
  }
}

@media only screen and (max-width: 480px) {
  .star-section {
    margin-top: var(--space-2);
    padding-top: var(--space-2);
    min-height: 25vh;
  }

  .star-text {
    font-size: var(--text-sm);
  }
}
</style>
