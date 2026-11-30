<script lang="ts"></script>

<template>
  <div class="pet-portraits">
    <p class="pet-portraits__title">Pet Portraits</p>
    <img src="/images/pet-portraits.webp" alt="pet portrait collage" />
  </div>
</template>

<style lang="css" scoped>
.pet-portraits {
  width: 100%;
  min-height: 75vh;
  padding-bottom: var(--space-8);
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.pet-portraits__title {
  font-size: var(--text-xxl);
  text-align: center;
  margin-bottom: calc(-1 * var(--space-1));
  color: var(--purple);
}

@media only screen and (max-width: 480px) {
  .pet-portraits {
    min-height: 50vh;
  }
  
  .pet-portraits__title {
    font-size: var(--text-xl);
    margin-bottom: auto;
  }
}
</style>