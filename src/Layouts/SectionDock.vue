<template>
  <!-- Thin reading-progress bar at the very top -->
  <div class="fixed top-0 left-0 right-0 h-[3px] z-50 pointer-events-none">
    <div class="h-full bg-gradient-to-r from-sky-500 via-secondary to-sky-500 origin-left transition-transform duration-150"
      :style="{ transform: `scaleX(${progress})` }"></div>
  </div>

  <!-- Floating section dock -->
  <nav aria-label="Sections"
    class="fixed z-50 bottom-4 left-1/2 -translate-x-1/2 transition-all duration-500"
    :class="visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6 pointer-events-none'">
    <ul class="flex items-center gap-1 p-1.5 rounded-full border border-gray-300 dark:border-gray-700/60
      bg-white/80 dark:bg-gray-900/70 backdrop-blur-md shadow-lg">
      <li v-for="s in sections" :key="s.id">
        <a :href="`#${s.id}`" @click.prevent="go(s.id)" :aria-label="s.label"
          :aria-current="active === s.id ? 'true' : null"
          class="flex items-center gap-2 h-10 px-3 sm:px-4 rounded-full text-sm font-medium transition-all duration-300"
          :class="active === s.id
            ? 'bg-gray-900 text-white dark:bg-white dark:text-gray-900'
            : 'text-gray-600 hover:text-black hover:bg-gray-200/70 dark:text-gray-300 dark:hover:text-white dark:hover:bg-gray-700/50'">
          <i :class="s.icon"></i>
          <span class="hidden sm:inline">{{ s.label }}</span>
        </a>
      </li>
    </ul>
  </nav>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue';

const sections = [
  { id: 'home', label: 'Home', icon: 'fa-solid fa-house' },
  { id: 'about', label: 'About', icon: 'fa-solid fa-user' },
  { id: 'projects', label: 'Projects', icon: 'fa-solid fa-layer-group' },
  { id: 'contact', label: 'Contact', icon: 'fa-solid fa-paper-plane' },
];

const active = ref('home');
const progress = ref(0);
const visible = ref(false);
let observer;

function onScroll() {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  progress.value = max > 0 ? Math.min(window.scrollY / max, 1) : 0;
  // Keep the hero clean: show the dock once the visitor starts scrolling
  visible.value = window.scrollY > 120;
}

function go(id) {
  const el = document.getElementById(id);
  if (!el) return;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
}

onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // A section counts as active when it crosses the middle of the viewport
  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => { if (e.isIntersecting) active.value = e.target.id; });
    },
    { rootMargin: '-45% 0px -50% 0px' }
  );
  sections.forEach((s) => {
    const el = document.getElementById(s.id);
    if (el) observer.observe(el);
  });
});

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll);
  observer && observer.disconnect();
});
</script>
