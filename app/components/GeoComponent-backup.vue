<script setup lang="ts">
import { computed, ref } from 'vue'
//  Implement functionality to save the session data (e.g., speed, altitude, distance) to a database.

import { useGeolocation } from '@vueuse/core'

// const options = {
//     enableHighAccuracy: true,
//     timeout: 5000,
//     maximumAge: 0,
// }
// Lav chart over hastighed, højde, distance, max hastighed, tid, heading,
// accuracy i Plotly/Chart.js eller lign. evt. vha. Nuxt UI.
// Opsæt en knap til at starte og stoppe målingerne.
// Lav mulighed for at generere pdf med info fra sessionen.
// Lav mulighed for at gemme sessionen i en database.
// Lav mulighed for at se tidligere sessioner.
// Lav mulighed for holde skærm tændt under sessionen.
// Fix UI

const { coords, locatedAt, error, resume, pause } = useGeolocation()
const speedkmh = computed(() => {
  if (coords.value.speed) {
    return (coords.value.speed * 3.6).toFixed(2)
  }
  return 0
})
const altitude = computed(() => {
  if (coords.value.altitude) {
    return coords.value.altitude.toFixed(2)
  }
  return 0
})
const accurateAltitude = computed(() => {
  if (coords.value.altitude) {
    return coords.value.altitude.toFixed(2)
  }
  return 0
})
const accuracy = computed(() => {
  if (coords.value.accuracy) {
    return coords.value.accuracy.toFixed(2)
  }
  return 0
})
const heading = computed(() => {
  if (coords.value.heading) {
    return coords.value.heading.toFixed(2)
  }
  return 0
})

// create a function to show maximum speed in km/h during the session
let maxSpeed = 0
const maxSpeedkmh = computed(() => {
  if (coords.value.speed) {
    if (coords.value.speed > maxSpeed) {
      maxSpeed = coords.value.speed
    }
    return (maxSpeed * 3.6).toFixed(2)
  }
  return 0
})

// create function to show how many kilometers have been traveled during the session
let distance = 0
const distancekm = computed(() => {
  if (coords.value.speed) {
    distance = distance + coords.value.speed
    return (distance / 1000).toFixed(2)
  }
  return 0
})
</script>

<template>
  <!-- <pre lang="json">{{
            JSON.stringify(
                {
                    coords: {
                        accuracy: coords.accuracy,
                        latitude: coords.latitude,
                        longitude: coords.longitude,
                        altitude: coords.altitude,
                        altitudeAccuracy: coords.altitudeAccuracy,
                        heading: coords.heading,
                        speed: coords.speed,
                    },
                    locatedAt,
                    error: error ? error.message : error,
                },
                null,
                2
            )
        }}</pre> -->



<div class="grid rounded-xl overflow-hidden shadow w-full">
  <div class="px-6 py-4">
    <div class="text-sm opacity-70 flex items-center gap-2">
      <UIcon name="cil:speedometer" class="size-5" />
      <UIcon name="bi:speedometer" class="size-5" />
      Speed
    </div>
    <div class="text-4xl font-bold">
      {{ speedkmh }}
    </div>
    <div class="text-xs opacity-70">
      KM/T
    </div>
  </div>

    <div class="px-6 py-4">
      <div class="text-sm opacity-70">
        Max. Speed
      </div>
      <div class="text-4xl font-bold">
        {{ maxSpeedkmh }}
      </div>
      <div class="text-xs opacity-70">
        KM/T
      </div>
    </div>
    <div class="px-6 py-4">
      <div class="text-sm opacity-70">
        Max. Speed
      </div>
      <div class="text-4xl font-bold">
        {{ maxSpeed }}
      </div>
      <div class="text-xs opacity-70">
        KM/T
      </div>
    </div>
    <div class="px-6 py-4">
      <div class="text-sm opacity-70">
        Distance
      </div>
      <div class="text-4xl font-bold">
        {{ distancekm }}
      </div>
      <div class="text-xs opacity-70">
        KM/T
      </div>
    </div>
    <div class="px-6 py-4">
      <div class="text-sm opacity-70">
        Approx. altitude
      </div>
      <div class="text-4xl font-bold">
        {{ altitude }}
        <UIcon name="material-symbols-light:altitude-outline" class="size-5" />
      </div>
      <div class="text-xs opacity-70">
        M.O.H.
      </div>
    </div>
    <div class="px-6 py-4">
      <div class="text-sm opacity-70">
        Accurate altitude
      </div>
      <div class="text-4xl font-bold">
        {{ accurateAltitude }}
      </div>
      <div class="text-xs opacity-70">
        m.o.h.
      </div>
    </div>
    <div class="px-6 py-4">
      <div class="text-sm opacity-70">
        Heading
      </div>
      <div class="text-4xl font-bold">
        {{ heading }}
      </div>
      <div class="text-xs opacity-70" />
    </div>
    <div class="px-6 py-4">
      <div class="text-sm opacity-70">
        Accuracy
      </div>
      <div class="text-4xl font-bold">
        {{ accuracy }}
      </div>
      <div class="text-xs opacity-70" />
      <div class="mt-4">
        <UButton

          @click="resume"
        >
          Start watch
        </UButton>
        <div class="mt-4">
          <UButton

            @click="pause"
          >
            Pause watch
          </UButton>
        </div>
      </div>
    </div>
</div>
</template>