<script lang="ts">

export default {
  setup() {
    const isHovered = ref()

    const setIsHovered = (value: boolean) => {
      isHovered.value = value
    }

    return { isHovered, setIsHovered }
  },
  methods: {
    onMouseEnter() {
      this.setIsHovered(true)
    },
    onMouseLeave() {
      this.setIsHovered(false)
    }
  }
}
</script>

<template>
  <div class="aura">
    <p :data-active="isHovered" class="aura-text">✶ ✶ ✶</p>
    <p :data-active="isHovered" class="aura-text">Spending my time
      and energy on <span class="highlight" @mouseenter="onMouseEnter" @mouseleave="onMouseLeave">creativity</span>,
      <span class="highlight" @mouseenter="onMouseEnter" @mouseleave="onMouseLeave">craftsmanship</span>, and <span
        class="highlight" @mouseenter="onMouseEnter" @mouseleave="onMouseLeave">conviction</span>.</p>
  </div>
</template>

<style lang="css" scoped>
.aura {
  padding: var(--space-2);
  padding-bottom: var(--space-8);

  font-family: var(--font-space);
  font-size: var(--text-xxl);
  line-height: 100%;
  letter-spacing: -5%;
  color: var(--purple);
}

.aura-text {
  margin: 0;
  padding: 0;
  transition: color ease-out 600ms;
}

.aura-text[data-active="true"] {
  color: var(--light-pink);
}

.highlight {
  color: var(--magenta);
}

.placeholder {
  display: block;
  width: var(--space-2);
  height: var(--space-2);
  background: var(--magenta);
}

@media only screen and (max-width: 768px) {
  .aura {
    padding-left: var(--space-1);
    padding-right: var(--space-1);
    padding-bottom: var(--space-4);
    font-size: var(--text-xl);
  }
}
</style>
