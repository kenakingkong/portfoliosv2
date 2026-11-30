<script setup lang="ts">
useMyHead()
</script>

<template>
  <GoogleTagManagerNoScript />
  <main>
    <NavBar />
    <section style="height: 100vh">
      <HomeDancingName />
    </section>
    <section>
      <HomeValues />
    </section>
    <section>
      <HomeStarFace />
    </section>
    <section>
      <HomeVlogGallery />
    </section>
    <section>
      <HomeSplotch />
    </section>
    <section>
      <HomeArtGallery />
    </section>
    <section>
      <HomeMakArchives />
    </section>
    <section>
      <HomeContact />
    </section>
    <footer>
      <div class="section__footer">
        <HomeFooter />
      </div>
      <div class="section__copyright">
        <p class="section__copyright-text">
          &copy; {{ new Date().getFullYear() }} Makena Kong
        </p>
      </div>
    </footer>
  </main>
</template>

<style scoped lang="css">
body {
  overflow: hidden;
}

main {
  background: var(--light-pink);

  display: flex;
  flex-direction: column;
}

.section__footer {
  width: 100%;
  max-width: calc(min(100vw, 1440px));
  margin: auto;
  display: flex;
  flex-direction: row;
}

.section__copyright-text {
  text-align: center;
  font-family: var(--font-space);
  font-size: var(--text-xs);
}

@media only screen and (max-width: 600px) {
  .section__footer {
    flex-direction: column;
  }
}
</style>
