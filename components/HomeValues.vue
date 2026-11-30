<script lang="ts">
import { ref } from "vue";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default {
  setup() {
    const content = ref()
    return { content }
  },
  data: () => ({
    animation: null as GSAPTween | null,
    breath: null as GSAPTimeline | null,
  }),
  mounted() {
    if (!this.content) return;

    this.animation = gsap.fromTo(
      this.content,
      { '--aura-size': '5%' },
      {
        '--aura-size': '50%',
        ease: 'none',
        scrollTrigger: {
          trigger: this.content,
          start: 'top 60%',
          end: 'center center',
          scrub: true,
          once: true,
        },
      }
    );

    // slow, uneven breathing on top of the scroll-driven size — the swells and
    // dips have different lengths and depths so it never settles into a steady beat.
    // start on the last keyframe's value so the loop wraps around without a jump
    gsap.set(this.content, { '--aura-breath': 0.875 });
    this.breath = gsap.timeline({ repeat: -1, defaults: { ease: 'sine.inOut' } })
      .to(this.content, { '--aura-breath': 1.015, duration: 1.1 })
      .to(this.content, { '--aura-breath': 0.8, duration: 1.6 })
      .to(this.content, { '--aura-breath': 1.0125, duration: 1.1 })
      .to(this.content, { '--aura-breath': 0.875, duration: 1.2 });
  },
  unmounted() {
    if (this.animation) this.animation.kill()
    if (this.breath) this.breath.kill()
  },
}
</script>

<template>
  <div class="aura" ref="content">
    <p class="aura-text">✶ ✶ ✶</p>
    <p class="aura-text">Creativity, craftsmanship and conviction.</p>
    <p class="aura-text">✶ ✶ ✶</p>
  </div>
</template>

<style lang="css" scoped>
.aura {
  --aura-size: 5%;
  --aura-breath: 1;

  width: 100%;
  max-width: calc(min(100vw, 1440px));
  min-height: calc(min(90vh, 800px));
  margin: auto;
  padding: var(--space-4);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: var(--space-2);

  font-family: var(--font-space);
  font-size: var(--text-xl);
  letter-spacing: -5%;
  text-align: center;

  background: radial-gradient(ellipse calc(var(--aura-size) * var(--aura-breath)) calc(var(--aura-size) * var(--aura-breath)) at center, rgba(255, 0, 255, 0.5) 0%, rgba(255, 240, 245, 0.5) 100%);
  color: var(--light-pink);
}

.aura-text {
  margin: 0;
  padding: 0;
  max-width: 60vw;
}
</style>
