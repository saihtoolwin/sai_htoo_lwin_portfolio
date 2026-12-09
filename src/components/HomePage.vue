<template>
  <div class="container mx-auto min-h-[100svh] flex flex-col px-4 sm:px-6 lg:px-10 py-3 md:py-5">
    <NavbarPage></NavbarPage>

    <div class="flex-1 grid content-center items-center gap-4 md:grid-cols-[auto_minmax(0,44rem)] md:justify-center md:gap-10 lg:gap-16 py-3">
      <!-- Photo: zoomed in on phones, full picture on larger screens -->
      <div class="justify-self-center md:justify-self-auto overflow-hidden aspect-square md:aspect-[3/4] rounded-2xl md:rounded-3xl w-[clamp(5rem,17svh,9rem)] md:w-[min(30vw,46svh,24rem)]">
        <img src="../assets/profileImg/2026-08-08 13.58.46.jpg" alt="Sai Htoo Lwin"
          class="h-full w-full object-cover object-bottom scale-[1.8] origin-[60%_88%] md:scale-100" />
      </div>

      <!-- Introduction -->
      <div class="min-w-0">
        <h1 ref="nameHeading" class="font-semibold leading-none tracking-[-0.025em] text-gray-900 dark:text-white
          text-4xl lg:text-5xl xl:text-[3.5rem]">
          <span class="text-gray-500 dark:text-gray-400">Hi, I'm</span> Sai Htoo Lwin
        </h1>

        <p ref="subtitle" class="mt-2 md:mt-4 min-h-[1.75rem] text-xl md:text-2xl text-primary">
          <span>{{ typedRole }}</span><span class="caret" aria-hidden="true">|</span>
        </p>

        <p ref="description" class="mt-2 md:mt-4 max-w-3xl text-pretty text-base lg:text-lg leading-relaxed text-gray-600 dark:text-gray-400">
          I love turning ideas into elegant, functional applications. I focus on clean design, smooth interactions, and
          building products that look great and perform even better across all platforms.
        </p>

        <!-- Buttons and social links -->
        <div ref="actions" class="mt-5 md:mt-7 flex flex-wrap items-center gap-3">
          <a href="#projects" class="h-12 px-5 lg:px-6 inline-flex items-center rounded-xl font-semibold bg-primary text-on-primary hover:bg-primary/90 transition-colors">
            See my projects
          </a>
          <a href="#contact" class="h-12 px-5 lg:px-6 inline-flex items-center rounded-xl font-semibold border border-line text-gray-900 dark:text-white hover:bg-card transition-colors">
            Contact me
          </a>
          <div class="flex gap-6 lg:ml-3 py-1 text-2xl text-gray-900 dark:text-white">
            <a v-for="s in socials" :key="s.name" :href="s.url" target="_blank" rel="noopener noreferrer"
              :aria-label="s.name" class="hover:text-primary transition-colors">
              <i :class="s.icon"></i>
            </a>
          </div>
        </div>

        <!-- Availability, experience, projects, tools -->
        <dl ref="facts" class="mt-4 md:mt-8 pt-4 md:pt-6 border-t border-line flex flex-wrap lg:justify-between gap-x-5 sm:gap-x-8 gap-y-3">
          <div class="flex flex-col-reverse">
            <dt class="text-sm text-gray-600 dark:text-gray-400">Bangkok {{ localTime }}</dt>
            <dd class="flex items-center gap-2 font-semibold lg:text-lg text-gray-900 dark:text-white">
              <span class="h-2 w-2 rounded-full bg-green-500 shrink-0"></span>Open to work
            </dd>
          </div>
          <div v-for="f in factList" :key="f.label" class="flex flex-col-reverse" :class="f.wide && 'hidden xl:flex'">
            <dt class="text-sm text-gray-600 dark:text-gray-400">{{ f.label }}</dt>
            <dd class="font-semibold lg:text-lg text-gray-900 dark:text-white">{{ f.value }}</dd>
          </div>
        </dl>
      </div>
    </div>
  </div>
</template>
<script>
import NavbarPage from '@/Layouts/NavbarPage.vue';
import { ref, onMounted, onBeforeUnmount } from 'vue';
import gsap from 'gsap';

export default {
  name: 'HomePage',
  components: {
    NavbarPage,
  },
  setup() {
    const nameHeading = ref(null);
    const subtitle = ref(null);
    const description = ref(null);
    const actions = ref(null);
    const facts = ref(null);

    const socials = [
      { name: 'GitHub', icon: 'fa-brands fa-github', url: 'https://github.com/saihtoolwin' },
      { name: 'LinkedIn', icon: 'fa-brands fa-linkedin', url: 'https://www.linkedin.com/in/sai-htoo-lwin-05b7722b5/' },
      { name: 'Instagram', icon: 'fa-brands fa-instagram', url: 'https://www.instagram.com/saihtoolwin1562' },
      { name: 'Facebook', icon: 'fa-brands fa-square-facebook', url: 'https://www.facebook.com/share/17n8BtFa32/?mibextid=wwXIfr' },
    ];
    const factList = [
      { value: '2+ years', label: 'Experience' },
      { value: '10+ projects', label: 'Completed' },
      { value: 'Laravel, Vue, React, Flutter', label: 'Main tools', wide: true },
    ];

    // Typing effect that cycles through roles
    const roles = ['Web & Mobile Developer', 'Laravel · Vue · React', 'Flutter App Builder', 'Full-Stack Problem Solver'];
    const typedRole = ref(roles[0]);
    let typeTimer, clockTimer;

    function startTyping() {
      let roleIdx = 0, charIdx = roles[0].length, deleting = true;
      const tick = () => {
        const word = roles[roleIdx];
        charIdx += deleting ? -1 : 1;
        typedRole.value = word.slice(0, charIdx);
        let delay = deleting ? 40 : 80;
        if (!deleting && charIdx === word.length) { deleting = true; delay = 2200; }
        else if (deleting && charIdx === 0) { deleting = false; roleIdx = (roleIdx + 1) % roles.length; delay = 300; }
        typeTimer = setTimeout(tick, delay);
      };
      typeTimer = setTimeout(tick, 3000);
    }

    // Visitor sees the developer's local time, not their own
    const localTime = ref('');
    const fmt = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Bangkok' });
    const updateClock = () => { localTime.value = fmt.format(new Date()); };
    updateClock();

    onMounted(() => {
      clockTimer = setInterval(updateClock, 30000);
      if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) startTyping();

      // Text appears line by line
      gsap.from([nameHeading.value, subtitle.value, description.value, actions.value, facts.value], {
        y: 20,
        opacity: 0,
        duration: 0.7,
        stagger: 0.12,
        ease: 'power3.out',
      });
    });

    onBeforeUnmount(() => {
      clearTimeout(typeTimer);
      clearInterval(clockTimer);
    });

    return {
      typedRole,
      localTime,
      nameHeading,
      subtitle,
      description,
      actions,
      facts,
      socials,
      factList
    };
  }
}
</script>


<style scoped>
.caret {
  margin-left: 2px;
  color: rgb(var(--primary));
  animation: blink 1s steps(1) infinite;
}

@keyframes blink {
  50% { opacity: 0; }
}
</style>
