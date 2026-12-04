<script lang="ts">
export default {
  data() {
  },
  setup() {
    const result = ref<string>('intro') // intro, play, win, lose, form, done
    return { result }
  },
  methods: {
    onPlay() {
      this.result = 'play'
    },
    onWin() {
      this.result = 'win'
    },
    onLose() {
      this.result = 'lose'
    },
    onForm() {
      this.result = 'form'
    },
    onDone() {
      this.result = 'done'
    }
  }
}
</script>

<template>
  <div class="container">
    <div v-if="result == 'intro'" class="screen">
      <p class="message">
        Oh so you want to get in touch? You can message me ONLY if you can guess the artist's name. You get
        FIVE tries. If you don't get it, no contact.
      </p>
      <button class="button" @click="onPlay">Start guessing</button>
    </div>
    <div v-if="result == 'play'" class="screen">
      <Wordle @win="onWin" @lose="onLose" />
    </div>
    <div v-if="result == 'win'" class="screen">
      <p class="message">
        Wow, you really know your artists!<br />
      </p>
      <button class="button" @click="onForm">Send a message</button>
    </div>
    <div v-if="result == 'lose'" class="screen">
      <p class="message">
        Sorry, you didn't guess the correct artist. Please don't contact me.
      </p>
      <p class="message__small">
        If you really need to get in touch, dm me on social media.
      </p>
    </div>
    <div v-if="result == 'form'" class="screen">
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

.screen {
}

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
    font-size: var(--text-lg);
  }

  .button {
    padding: calc(var(--space-1) / 2) var(--space-1);
    font-size: var(--text-md);
  }
}
</style>