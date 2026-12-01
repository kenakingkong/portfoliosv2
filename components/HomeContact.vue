<script lang="ts">
</script>

<template>
  <div class="container">
    <HomeSectionHeader>
      ✶✶✶<br />Do you want to get in <span style="color: var(--magenta)">touch</span> with me?
    </HomeSectionHeader>
    <a href="/contact" class="contact">
      Fill out the form →
    </a>
  </div>
</template>

<style lang="css" scoped>
.container {
  padding-bottom: var(--space-8);
}

.contact {
  display: block;
  width: max-content;
  margin: 0 var(--space-2);
  padding: var(--space-1);
  font-family: var(--font-sans);
  font-weight: bold;
  font-size: var(--text-lg);
  line-height: 100%;
  letter-spacing: -5%;
  text-align: center;
  color: var(--magenta);
  text-decoration: none;
  border: 2px solid var(--magenta);

  &:hover {
    background-color: var(--white);
  }
}

@media only screen and (max-width: 768px) {
  .contact {
    margin: 0 var(--space-1);
  }
}
</style>