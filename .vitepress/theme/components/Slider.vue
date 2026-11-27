<!-- Replacement for vue-easy-slider (Vue 2 only). Usage in markdown:
  <slider>
    <slider-item><img src="..."></slider-item>
  </slider>
-->
<template>
  <div class="slider">
    <div class="slider-track" ref="track" @scroll="onScroll">
      <slot />
    </div>
    <button class="slider-btn prev" @click="go(index - 1)" :disabled="index === 0" aria-label="Previous">‹</button>
    <button class="slider-btn next" @click="go(index + 1)" :disabled="index >= count - 1" aria-label="Next">›</button>
    <div class="slider-dots">
      <button
        v-for="i in count"
        :key="i"
        :class="{ active: i - 1 === index }"
        @click="go(i - 1)"
        :aria-label="`Slide ${i}`"
      />
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return { index: 0, count: 0 };
  },
  mounted() {
    this.count = this.$refs.track.children.length;
  },
  methods: {
    go(i) {
      const track = this.$refs.track;
      i = Math.max(0, Math.min(i, this.count - 1));
      track.scrollTo({ left: i * track.clientWidth, behavior: "smooth" });
    },
    onScroll() {
      const track = this.$refs.track;
      this.index = Math.round(track.scrollLeft / track.clientWidth);
    }
  }
};
</script>

<style>
.slider {
  position: relative;
  margin: 1rem 0;
}
.slider-track {
  display: flex;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  scrollbar-width: none;
}
.slider-track::-webkit-scrollbar {
  display: none;
}
.slider-btn {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 2.5rem;
  height: 2.5rem;
  border-radius: 50%;
  background: rgba(0, 0, 0, 0.45);
  color: white;
  font-size: 1.6rem;
  line-height: 1;
}
.slider-btn:disabled {
  opacity: 0.2;
}
.slider-btn.prev {
  left: 0.5rem;
}
.slider-btn.next {
  right: 0.5rem;
}
.slider-dots {
  display: flex;
  justify-content: center;
  gap: 0.4rem;
  margin-top: 0.5rem;
}
.slider-dots button {
  width: 0.6rem;
  height: 0.6rem;
  border-radius: 50%;
  background: var(--vp-c-divider);
}
.slider-dots button.active {
  background: var(--vp-c-brand-1);
}
</style>
