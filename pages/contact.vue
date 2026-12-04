<script setup lang="ts">
import Wordle from '~/components/Wordle.vue';
import { useMyHead } from '~/composables';
useMyHead("Contact")
</script>

<template>
  <GoogleTagManagerNoScript />
  <main>
    <NavBar />
    <ContactSection />
    <!-- <Wordle /> -->
    <!-- <ContactForm /> -->
  </main>
</template>

<style scoped lang="css">
main {
  height: 100vh;
  width: 100vw;
  overflow: hidden;
  display: flex;
  flex-direction: column;
}
</style>
