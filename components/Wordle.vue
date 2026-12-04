<script lang="ts">
const ARTIST_LIST = [
  "BACON",
  "BOSCH",
  "DEGAS",
  "ERNST",
  "FREUD",
  "GORKY",
  "KAHLO",
  "KLIMT",
  "KLINE",
  "LEGER",
  "MONET",
  "MUNCH",
  "RODIN"
]

export default {
  emits: ['win', 'lose'],
  setup() {
    const answer = ref<string>(ARTIST_LIST[Math.floor(Math.random() * ARTIST_LIST.length)])
    return { answer }
  },
  methods: {
    onWin() {
      console.log('emitted win')
      this.$emit('win')
    },
    onLose() {
      console.log('emitted lose')
      this.$emit('lose')
    }
  }
}
</script>

<template>
  <WordleBoard :answer="answer" @win="onWin" @lose="onLose" />
</template>

<style lang="css" scoped></style>