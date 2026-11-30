<script lang="ts">
import { defineComponent, markRaw } from "vue";
import { gsap } from "gsap";

// same star as the clip-path, as fractions of the layer's box
const STAR: [number, number][] = [
  [0.5, 0], [0.618, 0.382], [1, 0.382], [0.691, 0.618], [0.809, 1],
  [0.5, 0.764], [0.191, 1], [0.309, 0.618], [0, 0.382], [0.382, 0.382],
];

// ray-casting point-in-polygon test
const inStar = (px: number, py: number) => {
  let inside = false;
  for (let i = 0, j = STAR.length - 1; i < STAR.length; j = i++) {
    const [xi, yi] = STAR[i];
    const [xj, yj] = STAR[j];
    if (yi > py !== yj > py && px < ((xj - xi) * (py - yi)) / (yj - yi) + xi) {
      inside = !inside;
    }
  }
  return inside;
};

export default defineComponent({
  data() {
    return {
      // 1 = full blur, lower = sharper. GSAP animates this plain object.
      blur: markRaw({ k: 1 }),
      hovering: false,
    };
  },

  mounted() {
    window.addEventListener("mousemove", this.onWindowMove);
  },

  beforeUnmount() {
    window.removeEventListener("mousemove", this.onWindowMove);
    gsap.killTweensOf(this.blur);
  },

  methods: {
    apply() {
      const el = this.$refs.layer as HTMLElement | undefined;
      el?.style.setProperty("--blur-k", String(this.blur.k));
    },

    onWindowMove(e: MouseEvent) {
      const el = this.$refs.layer as HTMLElement | undefined;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const over = inStar(
        (e.clientX - rect.left) / rect.width,
        (e.clientY - rect.top) / rect.height
      );

      if (over === this.hovering) return;
      this.hovering = over;

      gsap.to(this.blur, {
        k: over ? 0.1 : 1, // 0.4 = unblur a little, 0 = fully sharp
        duration: 1,
        ease: "power2.out",
        overwrite: "auto",
        onUpdate: this.apply,
      });
    },
  },
});
</script>

<template>
  <div class="star-blur">
    <img src="/images/dual-face-star.webp" alt="star face peekaboo" />
    <div ref="layer" class="star-blur__layer"></div>
  </div>
</template>

<style scoped>
.star-blur {
  position: relative;
}

img {
  width: 100%;
}

.star-blur__layer {
  position: absolute;
  top: 2.5%;
  left: -14.5%;
  width: 60%;
  aspect-ratio: 1.0515;
  pointer-events: none;

  --blur-k: 1;

  backdrop-filter: blur(calc(var(--space-2) * var(--blur-k)));
  -webkit-backdrop-filter: blur(calc(var(--space-2) * var(--blur-k)));

  clip-path: polygon(50% 0%, 61.8% 38.2%, 100% 38.2%, 69.1% 61.8%, 80.9% 100%,
      50% 76.4%, 19.1% 100%, 30.9% 61.8%, 0% 38.2%, 38.2% 38.2%);
  -webkit-clip-path: polygon(50% 0%, 61.8% 38.2%, 100% 38.2%, 69.1% 61.8%, 80.9% 100%,
      50% 76.4%, 19.1% 100%, 30.9% 61.8%, 0% 38.2%, 38.2% 38.2%);
}
</style>