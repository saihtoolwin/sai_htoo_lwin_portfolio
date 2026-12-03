<template>
  <div class="min-h-screen overflow-x-hidden pb-24 dark:bg-gradient-to-br dark:from-slate-900 dark:to-gray-900 bg-gray-50"
    @mousemove="trackSpotlight">
    <section id="home"><HomePage class="mb-16"></HomePage></section>
    <section id="about"><AboutPage class="relative"></AboutPage></section>
    <section id="projects"><ProjectPage></ProjectPage></section>
    <section id="contact"><ContactPage></ContactPage></section>
    <SectionDock></SectionDock>
  </div>
</template>
<script>
import HomePage from "./components/HomePage.vue";
import AboutPage from "./components/AboutPage.vue";
import ProjectPage from "./components/ProjectPage.vue";
import ContactPage from "./components/ContactPage.vue";
import SectionDock from "./Layouts/SectionDock.vue";

export default {
  name: 'App',
  components: {
    HomePage,
    AboutPage,
    ProjectPage,
    ContactPage,
    SectionDock
  },
  methods: {
    // Feeds the cursor position into any `.spotlight` card under the pointer
    trackSpotlight(e) {
      const card = e.target.closest && e.target.closest('.spotlight');
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - r.left}px`);
      card.style.setProperty('--my', `${e.clientY - r.top}px`);
    }
  }
}
</script>

<style>
html {
  scroll-behavior: smooth;
}
body {
  @apply font-apple;
}
section[id] {
  scroll-margin-top: 1rem;
}

/* Cursor-following glow on cards (desktop pointers only) */
.spotlight {
  position: relative;
  isolation: isolate;
}
@media (hover: hover) {
  .spotlight::before {
    content: "";
    position: absolute;
    inset: 0;
    border-radius: inherit;
    pointer-events: none;
    z-index: -1;
    opacity: 0;
    transition: opacity 0.3s ease;
    background: radial-gradient(260px circle at var(--mx, 50%) var(--my, 50%), rgba(51, 255, 204, 0.12), transparent 70%);
  }
  .spotlight:hover::before {
    opacity: 1;
  }
}

@media (prefers-reduced-motion: reduce) {
  html {
    scroll-behavior: auto;
  }
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
</style>
