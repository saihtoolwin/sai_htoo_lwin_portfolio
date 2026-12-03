<script setup>
import { ref, onMounted } from 'vue';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const contactFrom = ref(null);
const contactRight = ref(null);

onMounted(() => {

  // LEFT SIDE
  ScrollTrigger.create({
    trigger: contactFrom.value,
    start: "top bottom",
    end: "bottom top",
    onEnter: () => {
      gsap.fromTo(
        contactFrom.value,
        { opacity: 0, y: 200 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power3.out",
        }
      );
    },
    onLeaveBack: () => {
      gsap.set(contactFrom.value, { opacity: 0, y: 200 });
    }
  });

  // RIGHT SIDE
  ScrollTrigger.create({
    trigger: contactRight.value,
    start: "top bottom",
    end: "bottom top",
    onEnter: () => {
      gsap.fromTo(
        contactRight.value,
        { opacity: 0, y: 200 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power3.out",
        }
      );
    },
    onLeaveBack: () => {
      gsap.set(contactRight.value, { opacity: 0, y: 200 });
    }
  });

});
</script>


<template>
  <div class="container mx-auto flex flex-col items-center justify-center py-16 px-4 sm:px-6">

    <!-- Header -->
    <div class="text-center mb-6 md:mb-12">
      <h2 class="text-xl md:text-3xl lg:text-4xl font-extrabold text-black dark:text-white mb-4">
        Let's Build Something Together 🚀
      </h2>
      <p class="text-gray-600 dark:text-gray-400 text-sm md:text-lg max-w-xl mx-auto">
        Have an idea, collaboration, or just want to say hi? Reach out — I'm always open to exciting opportunities!
      </p>
    </div>

    <div ref="contactFrom"
      class="grid md:grid-cols-2 gap-8 md:gap-10 max-w-5xl w-full border border-gray-300 dark:bg-gray-800/50 dark:border-gray-700/50 backdrop-blur-sm rounded-2xl p-4 sm:p-6 md:p-10 shadow-xl">

      <!-- Left: Contact Info + Socials -->
      <div class="flex flex-col justify-between space-y-10">
        <div class="space-y-5">
          <div class="flex items-center space-x-4">
            <i class="fa-solid fa-envelope dark:text-white text-base md:text-2xl"></i>
            <a href="mailto:saihtoolwin66@gmail.com" class="dark:text-gray-200 text-sm md:text-lg break-all hover:underline">saihtoolwin66@gmail.com</a>
            <button type="button" @click="copyEmail" :aria-label="copied ? 'Email copied' : 'Copy email'"
              class="shrink-0 text-xs px-2 py-1 rounded-md border border-gray-300 dark:border-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700/60 transition">
              <i :class="copied ? 'fa-solid fa-check text-green-500' : 'fa-regular fa-copy'"></i>
              <span class="ml-1">{{ copied ? 'Copied' : 'Copy' }}</span>
            </button>
          </div>
          <div class="flex items-center space-x-4">
            <i class="fa-solid fa-phone dark:text-white text-base md:text-2xl"></i>
            <span class="dark:text-gray-200 text-sm md:text-lg">+95 9 123 456 789</span>
          </div>
          <div class="flex items-center space-x-4">
            <i class="fa-solid fa-location-dot dark:text-white text-base md:text-2xl"></i>
            <span class="dark:text-gray-200 text-sm md:text-lg">Bangkok, Thailand</span>
          </div>
        </div>

        <!-- Social Icons -->
        <div class="flex space-x-6 dark:text-gray-300 text-2xl mt-6">
          <a href="https://github.com/saihtoolwin" target="_blank" rel="noopener noreferrer" aria-label="GitHub" class="hover:text-sky-400 transition"><i class="fa-brands fa-github"></i></a>
          <a href="https://www.linkedin.com/in/sai-htoo-lwin-05b7722b5/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" class="hover:text-sky-400 transition"><i class="fa-brands fa-linkedin"></i></a>
          <a href="https://www.facebook.com/share/17n8BtFa32/?mibextid=wwXIfr" target="_blank" rel="noopener noreferrer" aria-label="Facebook" class="hover:text-sky-400 transition"><i class="fa-brands fa-facebook"></i></a>
          <a href="https://www.instagram.com/saihtoolwin1562" target="_blank" rel="noopener noreferrer" aria-label="Instagram" class="hover:text-sky-400 transition"><i class="fa-brands fa-instagram"></i></a>
        </div>
      </div>

      <!-- Right: Contact Form -->
      <form @submit.prevent="submitForm" class="space-y-5">
        <div class="grid md:grid-cols-2 gap-4">
          <input v-model="form.name" type="text" placeholder="Your Name" required
            class="w-full p-3 rounded-lg dark:bg-gray-900/60 border border-gray-700 dark:text-white placeholder-gray-400 focus:ring-2 focus:ring-sky-500 focus:outline-none" />
          <input v-model="form.email" type="email" placeholder="Email Address" required
            class="w-full p-3 rounded-lg dark:bg-gray-900/60 border border-gray-700 dark:text-white placeholder-gray-400 focus:ring-2 focus:ring-sky-500 focus:outline-none" />
        </div>

        <textarea v-model="form.message" rows="5" placeholder="Tell me about your project..." required
          class="w-full p-3 rounded-lg dark:bg-gray-900/60 border border-gray-700 dark:text-white placeholder-gray-400 focus:ring-2 focus:ring-sky-500 focus:outline-none"></textarea>

        <button type="submit" :disabled="loading"
          class="w-full py-3 rounded-lg bg-sky-600 hover:bg-sky-500 text-white font-semibold text-sm md:text-lg transition shadow-lg hover:shadow-sky-400/40 disabled:opacity-50 disabled:cursor-not-allowed">
          {{ loading ? 'Sending...' : 'Send Message' }}
        </button>

        <!-- Success/Error Messages -->
        <div v-if="success" class="p-3 rounded-lg bg-green-500/20 text-green-400 text-center">
          {{ success }}
        </div>
        <div v-if="error" class="p-3 rounded-lg bg-red-500/20 text-red-400 text-center">
          {{ error }}
        </div>
      </form>
    </div>

    <!-- Footer -->
    <div class="mt-10 text-gray-600 dark:text-gray-400 text-sm">
      Made with ❤️ by <span class="text-black dark:text-white font-semibold">Sai Htoo Lwin</span>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      form: { name: "", email: "", message: "" },
      loading: false,
      copied: false,
      success: "",
      error: "",
    };
  },
  methods: {
    async copyEmail() {
      try {
        await navigator.clipboard.writeText("saihtoolwin66@gmail.com");
        this.copied = true;
        setTimeout(() => (this.copied = false), 2000);
      } catch (e) {
        window.location.href = "mailto:saihtoolwin66@gmail.com";
      }
    },
    async submitForm() {
      this.loading = true;
      this.success = "";
      this.error = "";

      try {
        const response = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            service_id: process.env.VUE_APP_EMAILJS_SERVICE_ID,
            template_id: process.env.VUE_APP_EMAILJS_TEMPLATE_ID,
            user_id: process.env.VUE_APP_EMAILJS_PUBLIC_KEY,
            template_params: {
              from_name: this.form.name,
              from_email: this.form.email,
              message: this.form.message,
              to_email: "saihtoolwin66@gmail.com"
            },
          }),
        });

        if (response.ok) {
          this.success = " Your message has been sent successfully!";
          this.form = { name: "", email: "", message: "" };
        } else {
          this.error = "⚠️ We couldn’t send your message. Please try again in a moment.";
        }
      } catch (err) {
        console.error("EmailJS Error:", err);
        this.error = "❌Something went wrong. Please try again later.";
      } finally {
        this.loading = false;
      }

    },
  },
};
</script>
