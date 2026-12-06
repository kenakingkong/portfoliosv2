import { ARTISTS, type ArtistEntry } from "~/data/artists";

const DEFAULT_ROWS = 5;
const DEFAULT_COLS = 5;

export function useWorlde() {
  const rows = DEFAULT_ROWS;
  const cols = DEFAULT_COLS;

  const artists = Object.values(ARTISTS);

  const pickRandomArtist = (): ArtistEntry =>
    artists[Math.floor(Math.random() * artists.length)];

  const artist = ref<ArtistEntry>(pickRandomArtist());
  const answer = computed(() => artist.value.key);

  const outcome = ref<string | undefined>(); // win | lose
  const totalGuesses = ref<number | undefined>();

  const setOutcome = (result: string, guesses: any) => {
    outcome.value = result;
    totalGuesses.value = guesses;
  };

  return {
    artist,
    answer,
    rows,
    cols,
    outcome,
    totalGuesses,
    setOutcome,
  };
}
