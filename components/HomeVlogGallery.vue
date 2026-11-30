<script lang="ts">

const ITEMS = {
  "o-fve5BsB44": {
    "id": "o-fve5BsB44",
    "url": "https://www.youtube.com/watch?v=o-fve5BsB44",
    "title": "How to make custom matchboxes (easy DIY tutorial)",
    "thumbnail": "https://img.youtube.com/vi/o-fve5BsB44/maxresdefault.jpg",
    "gif": "/images/youtube/previews/o-fve5BsB44.webp"
  },
  "9URn6A3zJ5s": {
    "id": "9URn6A3zJ5s",
    "url": "https://www.youtube.com/watch?v=9URn6A3zJ5s",
    "title": "DIY Crochet 'MOM' Photostrip Holder",
    "thumbnail": "https://img.youtube.com/vi/9URn6A3zJ5s/maxresdefault.jpg",
    "gif": "/images/youtube/previews/9URn6A3zJ5s.webp"
  },
  "GoA79a4J7Hw": {
    "id": "GoA79a4J7Hw",
    "url": "https://www.youtube.com/watch?v=GoA79a4J7Hw",
    "title": "fish crab day with my po po",
    "thumbnail": "https://img.youtube.com/vi/GoA79a4J7Hw/maxresdefault.jpg",
    "gif": "/images/youtube/previews/GoA79a4J7Hw.webp"
  },
  "IIL_NAeIEsk": {
    "id": "IIL_NAeIEsk",
    "url": "https://www.youtube.com/watch?v=IIL_NAeIEsk",
    "title": "my grandma teaches me how to make dan tat (egg tarts)",
    "thumbnail": "https://img.youtube.com/vi/IIL_NAeIEsk/maxresdefault.jpg",
    "gif": "/images/youtube/previews/IIL_NAeIEsk.webp"
  },
  "R9K6m-cX2g0": {
    "id": "R9K6m-cX2g0",
    "url": "https://www.youtube.com/watch?v=R9K6m-cX2g0",
    "title": "my grandma teaches me how to make jook congee",
    "thumbnail": "https://img.youtube.com/vi/R9K6m-cX2g0/maxresdefault.jpg",
    "gif": "/images/youtube/previews/R9K6m-cX2g0.webp"
  },
  "feqHQVcYrhs": {
    "id": "feqHQVcYrhs",
    "url": "https://www.youtube.com/watch?v=feqHQVcYrhs",
    "title": "deep frying a  turkey on the beach: thanksgiving 2025",
    "thumbnail": "https://img.youtube.com/vi/feqHQVcYrhs/maxresdefault.jpg",
    "gif": "/images/youtube/previews/feqHQVcYrhs.webp"
  },
  "1dQj41ym7qE": {
    "id": "1dQj41ym7qE",
    "url": "https://www.youtube.com/watch?v=1dQj41ym7qE",
    "title": "how to order char siu in cantonese",
    "thumbnail": "https://img.youtube.com/vi/1dQj41ym7qE/maxresdefault.jpg",
    "gif": "/images/youtube/previews/1dQj41ym7qE.webp"
  },
  "d0SRpwSRWuY": {
    "id": "d0SRpwSRWuY",
    "url": "https://www.youtube.com/watch?v=d0SRpwSRWuY",
    "title": "how to crochet a pleated mini skirt",
    "thumbnail": "https://img.youtube.com/vi/d0SRpwSRWuY/maxresdefault.jpg",
    "gif": "/images/youtube/previews/d0SRpwSRWuY.webp"
  },
  "P1Tyb2gInPU": {
    "id": "P1Tyb2gInPU",
    "url": "https://www.youtube.com/watch?v=P1Tyb2gInPU",
    "title": "how to crochet a tie-front bikini top",
    "thumbnail": "https://img.youtube.com/vi/P1Tyb2gInPU/maxresdefault.jpg",
    "gif": "/images/youtube/previews/P1Tyb2gInPU.webp"
  }
}

const ITEM_LIST = Object.values(ITEMS)

export default {
  data: () => ({
    items: ITEM_LIST,
  }),
  setup() {
    const activeIndex = ref(0)

    const incrementIndex = () => {
      activeIndex.value = (activeIndex.value + 1) % ITEM_LIST.length
    }

    let interval: ReturnType<typeof setInterval> | undefined

    onMounted(() => {
      interval = setInterval(incrementIndex, 3000)
    })

    onUnmounted(() => {
      clearInterval(interval)
    })

    return { activeIndex }
  },
}
</script>

<template>
  <div class="vlogs">
    <p class="vlogs-header">
      A day in my life ✶
    </p>
    <ul class="gallery">
      <li v-for="(item, index) in items" :key="item.id" class="gallery-list-item">
        <a :href="item.url" :title="`${item.title} - ${item.url}`" class="gallery-item" :id="item.id">
          <img v-if="index === activeIndex" :src="item.gif" :alt="`${item.title} gif`" class="gallery-preview" />
          <img v-else :src="item.thumbnail" :alt="`${item.title} cover`" class="gallery-image" />
        </a>
      </li>
    </ul>
    <p class="vlogs-footer">
      Like, follow, subscribe on <a href="https://www.youtube.com/@makenakong">www.youtube.com/@makenakong</a>
    </p>
  </div>
</template>


<style lang="css" scoped>
.vlogs-header {
  width: 100%;
  margin: 0;
  padding: var(--space-2);
  font-family: var(--font-space);
  font-size: var(--text-xxl);
  line-height: 100%;
  letter-spacing: -5%;
  color: var(--purple);
}

.vlogs-footer {
  width: 100%;
  margin: 0;
  padding: var(--space-2);
  font-family: var(--font-sans);
  font-weight: bold;
  font-size: var(--text-xs);
  line-height: 100%;
  letter-spacing: -5%;
  text-align: center;
  color: var(--purple);
}

.gallery {
  display: grid;
  grid-template-columns: auto auto auto;
  list-style-type: none;
  margin: 0;
  padding: 0;
}

.gallery-list-item {
  padding: 0;
}

.gallery-item {
  display: block;
  width: 100%;
  height: 100%;
  aspect-ratio: 16/9;
}

.gallery-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  opacity: 0.8;
  filter: blur(0.8px);
  -webkit-filter: blur(0.8px);
}

.gallery-preview {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

/* Small devices (portrait tablets and large phones, 600px and up) */
@media only screen and (max-width: 992px) {
  .gallery {
    grid-template-columns: auto auto;
  }
}

@media only screen and (max-width: 768px) {
  .vlogs-header {
    font-size: var(--text-xl);
  }
}
</style>