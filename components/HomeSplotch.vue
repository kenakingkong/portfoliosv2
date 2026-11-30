<template>
  <div class="splotches">
  </div>
</template>


<style lang="css">
.purple-splotches {
  position: relative;
  min-height: 100vh;
  background:
    /* top-left bleed */
    radial-gradient(circle closest-side, rgba(124, 58, 237, .42), rgba(139, 92, 246, .26) 35%, rgba(139, 92, 246, .10) 65%, transparent) 5% 7% / 20vmin 20vmin no-repeat,
    radial-gradient(ellipse closest-side, rgba(139, 92, 246, .26), rgba(167, 139, 250, .12) 55%, transparent) 14% 16% / 22vmin 15vmin no-repeat,
    radial-gradient(circle closest-side, rgba(167, 139, 250, .14), rgba(167, 139, 250, .05) 60%, transparent) 3% 5% / 36vmin 36vmin no-repeat,

    /* top-right bleed */
    radial-gradient(ellipse closest-side, rgba(109, 40, 217, .36), rgba(139, 92, 246, .20) 38%, rgba(139, 92, 246, .08) 68%, transparent) 94% 14% / 24vmin 18vmin no-repeat,
    radial-gradient(circle closest-side, rgba(139, 92, 246, .18), rgba(167, 139, 250, .07) 58%, transparent) 88% 24% / 18vmin 18vmin no-repeat,

    /* bottom-right bleed */
    radial-gradient(circle closest-side, rgba(124, 58, 237, .40), rgba(139, 92, 246, .24) 36%, rgba(139, 92, 246, .09) 66%, transparent) 92% 90% / 26vmin 26vmin no-repeat,
    radial-gradient(ellipse closest-side, rgba(167, 139, 250, .22), rgba(167, 139, 250, .08) 55%, transparent) 78% 96% / 24vmin 14vmin no-repeat,
    radial-gradient(circle closest-side, rgba(167, 139, 250, .12), rgba(167, 139, 250, .04) 60%, transparent) 97% 95% / 40vmin 40vmin no-repeat,

    /* bottom-left bleed */
    radial-gradient(ellipse closest-side, rgba(139, 92, 246, .34), rgba(139, 92, 246, .18) 40%, rgba(139, 92, 246, .07) 68%, transparent) 7% 88% / 22vmin 28vmin no-repeat,
    radial-gradient(circle closest-side, rgba(192, 132, 252, .20), rgba(192, 132, 252, .07) 58%, transparent) 16% 95% / 16vmin 16vmin no-repeat,

    /* mid-edge strays */
    radial-gradient(circle closest-side, rgba(139, 92, 246, .22), rgba(139, 92, 246, .08) 60%, transparent) 99% 54% / 14vmin 14vmin no-repeat,
    radial-gradient(ellipse closest-side, rgba(139, 92, 246, .18), rgba(139, 92, 246, .06) 60%, transparent) 1% 48% / 12vmin 18vmin no-repeat,

    /* tiny specks */
    radial-gradient(circle closest-side, rgba(109, 40, 217, .45), transparent) 27% 5% / 3vmin 3vmin no-repeat,
    radial-gradient(circle closest-side, rgba(109, 40, 217, .40), transparent) 71% 3% / 2vmin 2vmin no-repeat,
    radial-gradient(circle closest-side, rgba(109, 40, 217, .38), transparent) 96% 70% / 2.5vmin 2.5vmin no-repeat,
    radial-gradient(circle closest-side, rgba(109, 40, 217, .40), transparent) 4% 70% / 2vmin 2vmin no-repeat,
    radial-gradient(circle closest-side, rgba(109, 40, 217, .35), transparent) 58% 97% / 3vmin 3vmin no-repeat,

    #FFF0F5;
}

.purple-splotches::after {
  content: "";
  position: absolute;
  inset: 0;
  pointer-events: none;
  background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='200' height='200'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/><feColorMatrix type='saturate' values='0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>");
  opacity: .3;
  mix-blend-mode: multiply;
}
</style>