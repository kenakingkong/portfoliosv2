<script lang="ts">
const DEFAULT_ROWS = 5
const DEFAULT_COLS = 5
const DEFAULT_WORD = "MONET"
const TIMEOUT = 2000 // ms

interface IWordleGuessChar {
  char?: string,
  matchStatus?: string // "exact" | "present" | "invalid"
}

interface IWordleGuess {
  isMatch: boolean
  charMap: Record<string, IWordleGuessChar>
}

interface ICurrGuess {
  row: number,
  charMap: Record<number, string | undefined>
}


const EMPTY_CHAR_MAP = {
  0: undefined, 1: undefined, 2: undefined, 3: undefined, 4: undefined
}

const EMPTY_GUESSES: Record<number, IWordleGuess> = {
  0: { isMatch: false },
  1: { isMatch: false },
  2: { isMatch: false },
  3: { isMatch: false },
  4: { isMatch: false }
}

export default {
  props: {
    answer: { type: String, default: DEFAULT_WORD },
    cols: { type: Number, default: DEFAULT_COLS },
    rows: { type: Number, default: DEFAULT_ROWS },
    setOutcome: { type: Function },
    imageUrl: { type: String }
  },
  setup() {
    const boardKey = ref<number>(0)
    const gameState = ref<string>("active") // active | win | lose
    const currGuess = ref<ICurrGuess>({ row: 0, charMap: { ...EMPTY_CHAR_MAP } })
    const guesses = ref<Record<string, IWordleGuess>>(structuredClone(EMPTY_GUESSES))

    return { boardKey, gameState, currGuess, guesses }
  },
  methods: {
    async resetBoard() {
      this.gameState = "active"
      this.guesses = structuredClone(EMPTY_GUESSES)
      this.currGuess = { row: 0, charMap: { ...EMPTY_CHAR_MAP } }
      this.boardKey += 1
      await this.$nextTick()
      this.focusInput(0, 0, 0)
    },
    focusInput(row: number, col: number, direction: number = 0) {
      const targetCol = col + direction
      if (targetCol < 0 || targetCol >= this.cols) return

      const el = document.querySelector<HTMLInputElement>(
        `input[data-row="${row}"][data-col="${targetCol}"]`
      )
      el?.focus()
    },
    async setNewGuess(row: number) {
      this.currGuess = { row: row, charMap: { ...EMPTY_CHAR_MAP } }
      await this.$nextTick()
      this.focusInput(row, 0, 0)
    },
    buildCurrGuess(row: number, col: number, char?: string) {
      if (row >= this.rows) return;

      this.currGuess = { row: row, charMap: { ...this.currGuess.charMap, [col]: char } }
    },
    confirmGuess() {
      const charList = Object.values(this.currGuess.charMap).filter(x => x)
      if (charList.length < this.cols) return;

      const guess = charList.join('')

      if (guess == this.answer) {
        this.guesses[this.currGuess.row] = {
          isMatch: true,
          charMap: {
            0: { char: this.currGuess.charMap[0], matchStatus: "exact" },
            1: { char: this.currGuess.charMap[1], matchStatus: "exact" },
            2: { char: this.currGuess.charMap[2], matchStatus: "exact" },
            3: { char: this.currGuess.charMap[3], matchStatus: "exact" },
            4: { char: this.currGuess.charMap[4], matchStatus: "exact" }
          }
        }
      }
      else {
        const answerCharSet = new Set(this.answer)

        const charStatus = (idx: number, char?: string) => {
          if (!char) return "invalid"
          if (this.answer[idx] == char) return "exact"
          if (answerCharSet.has(char)) return "present"

          return "invalid"
        }

        this.guesses[this.currGuess.row] = {
          isMatch: false,
          charMap: {
            0: { char: this.currGuess.charMap[0], matchStatus: charStatus(0, this.currGuess.charMap[0]) },
            1: { char: this.currGuess.charMap[1], matchStatus: charStatus(1, this.currGuess.charMap[1]) },
            2: { char: this.currGuess.charMap[2], matchStatus: charStatus(2, this.currGuess.charMap[2]) },
            3: { char: this.currGuess.charMap[3], matchStatus: charStatus(3, this.currGuess.charMap[3]) },
            4: { char: this.currGuess.charMap[4], matchStatus: charStatus(4, this.currGuess.charMap[4]) }
          }
        }
      }
    },
    onBeforeInput(event: InputEvent) {
      const target = event.target as HTMLInputElement
      const row = Number(target.dataset.row)
      const col = Number(target.dataset.col)

      if (event.inputType.startsWith('delete')) {
        if (!target.value) {
          event.preventDefault()
          this.focusInput(row, col, -1)
        }
        return
      }

      event.preventDefault()

      const char = event.data?.[0]
      if (!char || !/^[a-z]$/i.test(char)) return

      const upper = char.toUpperCase()
      target.value = upper
      this.buildCurrGuess(row, col, upper)
      this.focusInput(row, col, 1)
    },
    onInput(event: InputEvent) {
      const target = event.target as HTMLInputElement
      const row = Number(target.dataset.row)
      const col = Number(target.dataset.col)

      if (!target.value) this.buildCurrGuess(row, col, undefined)
    },
    onKeyDown(event: KeyboardEvent) {
      const target = event.target as HTMLInputElement
      const row = Number(target.dataset.row)
      const col = Number(target.dataset.col)

      if (event.key == "Enter") {
        const charList = Object.values(this.currGuess.charMap).filter(x => x)
        if (charList.length < this.cols) return;

        this.confirmGuess()

        const gameIsWon = this.guesses[row].isMatch
        const gameIsLost = row + 1 >= this.rows

        if (gameIsWon || gameIsLost) {
          this.gameState = 'over'
          const outcome = gameIsWon ? "win" : "lose"

          setTimeout(() => {
            this.setOutcome?.(outcome, this.currGuess.row + 1)
            this.resetBoard()
            this.setNewGuess(-1)

          }, TIMEOUT)
          return;
        }

        const nextRow = row + 1
        this.setNewGuess(nextRow)
      }
    }
  }
}
</script>

<template>
  <div class="wordle-container">
    <div class="wordle-board-container" :key="boardKey" :data-state="gameState">
      <div v-for="(_, row) in rows" :key="`row-${row}`" :data-row="row">
        <div v-if="currGuess.row == row && gameState == 'active'" class="row">
          <!-- current guess: use input row -->
          <div v-for="(_, col) in cols" :key="`row-${row}-${col}`" :data-col="col">
            <input class="cell" type="text" :name="`row-${row}-col-${col}-input`" :data-row="row" :data-col="col"
              :value="currGuess.charMap[col] || undefined" @beforeinput="onBeforeInput" @input="onInput"
              @keydown="onKeyDown" />
          </div>
        </div>
        <div v-else class="row">
          <!-- past or future guess: use regular row -->
          <div class="col" v-for="(_, col) in cols" :key="`row-${row}-${col}`" :data-col="col">
            <div class="cell" :data-match-status="guesses?.[row]?.charMap?.[col]?.matchStatus || undefined">
              {{ guesses?.[row]?.charMap?.[col]?.char || undefined }}
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="wordle-image-container">
      <img :data-attempt="currGuess.row" :src="imageUrl" alt="preview image" class="image" loading="lazy" />
    </div>
  </div>
</template>

<style lang="css" scoped>
.wordle-container {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--space-1);
}

.wordle-board-container {
  margin: auto;
  width: max-content;
  border: 1px solid var(--purple);
}

.wordle-board-container[data-state="over"] {
  -webkit-animation: tilt-shaking 1000ms normal forwards ease-out;
  -moz-animation: tilt-shaking 1000ms normal forwards ease-out;
  animation: tilt-shaking 1000ms normal forwards ease-out;
}

.row {
  display: flex;
  flex-direction: row;
}

.cell {
  border: 1px solid var(--purple);
  height: 100px;
  width: 100px;

  display: flex;
  justify-content: center;
  align-items: center;

  font-family: var(--font-mono);
  font-size: var(--text-xxl);
  text-align: center;
  color: var(--purple);
}

.cell[input] {
  width: 100%;
  height: 100%;
}

.cell:focus {
  outline: 2px solid var(--purple);
  outline-offset: -2px;
}

.cell[data-match-status="exact"] {
  background-color: var(--magenta);
}

.cell[data-match-status="present"] {
  background-color: var(--light-pink);
}

.cell[data-match-status="invalid"] {
  background-color: rgb(0, 0, 0, 0.1);
}

.wordle-image-container {
  margin-left: auto;
  margin-right: auto;
}

.image {
  width: 500px;
  height: 500px;
  object-fit: contain;
}

.image[data-attempt="0"] {
  filter: blur(var(--space-4));
}

.image[data-attempt="1"] {
  filter: blur(var(--space-2));
}

.image[data-attempt="2"] {
  filter: blur(var(--space-1));
}

.image[data-attempt="3"] {
  filter: blur(calc(var(--space-1) / 2));
}

.image[data-attempt="4"] {
  filter: blur(calc(var(--space-1) / 4));
}

@keyframes tilt-n-move-shaking {
  0% {
    transform: translate(0, 0) rotate(0deg);
  }

  25% {
    transform: translate(5px, 5px) rotate(5deg);
  }

  50% {
    transform: translate(0, 0) rotate(0eg);
  }

  75% {
    transform: translate(-5px, 5px) rotate(-5deg);
  }

  100% {
    transform: translate(0, 0) rotate(0deg);
  }
}

@media only screen and (max-width: 1024px) {
  .wordle-container {
    grid-template-columns: 1fr;
    /* gap: calc(var(--space-1) / 2); */
  }

  .image {
    width: 250px;
    height: 250px;
  }
}

@media only screen and (max-width: 560px) {
  .wordle-container {
    grid-template-columns: 1fr;
    /* gap: calc(var(--space-1) / 2); */
  }

  .cell {
    height: 60px;
    width: 60px;

    font-size: var(--text-xl);
  }

  .image {
    width: 250px;
    height: 250px;
  }
}
</style>