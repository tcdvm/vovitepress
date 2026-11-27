<template>
  <div class="slider-item">
    <slot />
  </div>
</template>

<style>
.slider-item {
  flex: 0 0 100%;
  scroll-snap-align: start;
  display: flex;
  justify-content: center;
}
.slider-item img {
  max-width: 100%;
  max-height: 490px;
  object-fit: contain;
}
</style>
