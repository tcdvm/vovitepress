<!-- Text shown beside the hero buttons on the home page -->
<template>
  <div class="hero-note">No sign-up. No subscription. Free because you're loved ❤️</div>
</template>

<style>
.hero-note {
  /* the slot renders before the buttons; order moves it after them */
  order: 1;
  display: flex;
  align-items: center;
  padding: 0.375rem 0.75rem;
  color: var(--vp-c-text-2);
  font-weight: 500;
}
</style>
