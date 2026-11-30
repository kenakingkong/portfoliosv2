<template>
  <h2 class="home-section-header">
    <slot></slot>
  </h2>
</template>

<style lang="css" scoped>
.home-section-header {
  width: 100%;
  margin: 0;
  padding: var(--space-2);
  padding-top: var(--space-8);
  margin-top: var(--space-8);
  font-family: var(--font-space);
  font-weight: normal;
  font-size: var(--text-xxl);
  line-height: 100%;
  letter-spacing: -5%;
  color: var(--purple);
}

@media only screen and (max-width: 768px) {
  .home-section-header {
    padding: var(--space-1);
    font-size: var(--text-xl);
  }
}
</style>
