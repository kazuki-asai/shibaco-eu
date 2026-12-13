<template>
  <TheHeader />
  <main>
    <RouterView />
  </main>
  <TheFooter />
  <CookieConsent />
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useHead } from '@unhead/vue'
import TheHeader from './components/TheHeader.vue'
import TheFooter from './components/TheFooter.vue'
import CookieConsent from './components/CookieConsent.vue'
import { hreflangLinks } from '@/region/hreflang'

const route = useRoute()
useHead({
  link: computed(() => hreflangLinks(route.path)),
})
</script>

<style scoped>
main {
  min-height: 100vh;
}
</style>
