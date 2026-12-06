<script lang="ts">
import { ArtistEntry } from '~/data/artists';

export default {
  setup() {
    const state = ref<string>('intro') // intro, play, over, form
    const wordle = useWorlde()

    watch(() => wordle.outcome?.value, (outcome) => {
      if (outcome === 'win' || outcome === 'lose') {
        state.value = 'over'
      }
    })

    return { artist: wordle.artist, state, wordle }
  },
}
</script>

<template>
  <div class="container">
    <div v-if="state == 'intro'" class="screen">
      <p class="message">
        Oh so you want to get in touch? You can message me ONLY if you can guess the artist's name. You get
        FIVE tries. If you don't get it, no contact.
      </p>
      <button class="button" @click="state = 'play'">Start guessing</button>
    </div>
    <div v-if="state == 'play'" class="screen">
      <Wordle :answer="wordle.answer.value" :image-url="artist.imageUrl" :set-outcome="wordle.setOutcome" />
    </div>
    <div v-if="state == 'over'" class="screen">
      <div v-if="wordle.outcome.value == 'win'">
        <p class="message">
          Wow, you really know your artists!<br />
        </p>
        <button class="button" @click="state = 'form'">Send a message</button>
        <br />
        <hr />
        <p class="message__small">
          {{ wordle.totalGuesses.value == 5 ? "That was a close one! " : '' }}
          You guessed {{ wordle.answer }} in {{ wordle.totalGuesses.value }} {{ wordle.totalGuesses.value == 1 ? 'try' :
            'tries' }}.
          <WordleArtistShowcase :artist="artist" />
        </p>
      </div>
      <div v-if="wordle.outcome.value == 'lose'">
        <p class="message">
          Sorry, you didn't guess the correct artist. Please don't contact me.
        </p>
        <p class="message__small">
          If you really need to get in touch, dm me on social media.
        </p>
        <br />
        <hr />
        <p class="message__small">
          The artist was {{ wordle.answer }}.
        </p>
        <WordleArtistShowcase :artist="artist" />
      </div>
    </div>
    <div v-if="state == 'form'" class="screen">
      <ContactForm />
    </div>
  </div>
</template>

<style lang="css" scoped>
.container {
  position: relative;
  width: 100%;
  height: 100%;
  max-height: 80vh;
  padding: var(--space-2);
}

.screen {}

.message {
  font-family: var(--font-space);
  font-size: var(--text-xl);
}

.message__small {
  font-family: var(--font-space);
  font-size: var(--text-sm);
}

.button {
  padding: var(--space-1);
  border: 1px solid black;
  background-color: black;
  color: white;
  font-family: var(--font-space);
  font-size: var(--text-lg);
  font-weight: bold;
  cursor: pointer;
  text-align: right;
  transition-property: all;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 150ms;
}

@media only screen and (max-width: 480px) {
  .container {
    padding: var(--space-2);
  }

  .message {
    margin-top: 0;
    font-size: var(--text-lg);
  }

  .button {
    padding: calc(var(--space-1) / 2) var(--space-1);
    font-size: var(--text-md);
  }
}
</style>