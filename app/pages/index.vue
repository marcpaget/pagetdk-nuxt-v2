<script setup lang="ts">
useSeoMeta({
  title: 'Welcome to Paget.dk',
  description: 'Explore our projects, tools, and services',
})
</script>

<template>
  <main>
    <!-- Features Section -->
    <div class="min-h-screen py-3 bg-muted flex items-center">
      <div class="container mx-auto px-4">
        <h2 class="text-3xl font-bold text-center mb-12">Featured Projects</h2>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div class="flex flex-col rounded-xl bg-default shadow-xl">
            <div class="flex flex-auto flex-col gap-2 p-6">
              <h3 class="flex items-center gap-2 text-xl font-semibold">
                <Icon name="lucide:map" class="w-6 h-6" />
                GeoInfo
              </h3>
              <p>Real-time geolocation tracking with speed, altitude, and distance measurements.</p>
              <div class="flex flex-wrap items-center gap-2 justify-end">
                <UButton to="/geoinfo">Try It</UButton>
              </div>
            </div>
          </div>

          <div class="flex flex-col rounded-xl bg-default shadow-xl">
            <div class="flex flex-auto flex-col gap-2 p-6">
              <h3 class="flex items-center gap-2 text-xl font-semibold">
                <Icon name="lucide:flag" class="w-6 h-6" />
                Flag Quiz
              </h3>
              <p>Test your knowledge of world flags in this interactive quiz game.</p>
              <div class="flex flex-wrap items-center gap-2 justify-end">
                <UButton to="/flagquiz">Play Now</UButton>
              </div>
            </div>
          </div>

          <div class="flex flex-col rounded-xl bg-default shadow-xl">
            <div class="flex flex-auto flex-col gap-2 p-6">
              <h3 class="flex items-center gap-2 text-xl font-semibold">
                <Icon name="lucide:images" class="w-6 h-6" />
                Gallery
              </h3>
              <p>Browse through our collection of images and memories.</p>
              <div class="flex flex-wrap items-center gap-2 justify-end">
                <UButton to="/gallery">View Gallery</UButton>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- About Section -->
    <div class="py-20 bg-default">
      <div class="container mx-auto px-4 text-center">
        <div class="max-w-2xl mx-auto">
          <h2 class="text-3xl font-bold mb-8">About This Project</h2>
          <p class="text-lg mb-8">
            This is a showcase of modern web development using Nuxt.js, Vue.js, and Nuxt UI.
            Built with TypeScript, Supabase authentication, and various integrations.
          </p>
          <div class="flex flex-wrap justify-center gap-4">
            <UBadge size="lg" color="primary">Nuxt.js</UBadge>
            <UBadge size="lg" color="secondary">Vue.js</UBadge>
            <UBadge size="lg" color="primary">TypeScript</UBadge>
            <UBadge size="lg" color="info">Supabase</UBadge>
            <UBadge size="lg" color="success">Nuxt UI</UBadge>
          </div>
        </div>
      </div>
    </div>

  </main>
</template>
