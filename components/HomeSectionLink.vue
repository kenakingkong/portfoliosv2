<template>
  <div class="home-section-link">
    <slot></slot>
  </div>
</template>


<style lang="css" scoped>
.home-section-link {
  width: 100%;
  margin: 0;
  padding: var(--space-2);
  font-family: var(--font-sans);
  font-weight: bold;
  font-size: var(--text-sm);
  line-height: 100%;
  letter-spacing: -5%;
  text-align: center;
  color: var(--purple);
}
</style>