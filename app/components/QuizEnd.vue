<template>
  <UCard variant="subtle" class="max-w-md text-center mx-auto my-8 p-4">
     <template #header>
    <div class="flex flex-col mt-2">
      <div class="flex flex-col rounded-xl w-96 bg-default shadow-xl justify-center self-center">
        <div class="flex flex-auto flex-col gap-2 p-6 items-center text-center">
          <h1 class="text-3xl font-bold text-sky-600 mb-6">Quiz Completed!</h1>
          </div>
      </div>
      </div>
          </template>
          <div class="grid rounded-xl overflow-hidden shadow mb-6">
            <div class="px-6 py-4">
              <div class="text-sm opacity-70">Final Score</div>
              <div class="text-4xl font-bold text-green-600">{{ score }}/{{ totalQuestions }}</div>
              <div class="text-xs opacity-70">{{ scorePercentage }}% correct</div>
            </div>
          </div>
  
          <div class="flex flex-row justify-around w-full mb-4">
            <div class="text-center">
              <div class="text-green-600 font-bold text-xl">{{ score }}</div>
              <div class="text-sm">Correct</div>
            </div>
            <div class="text-center">
              <div class="text-red-600 font-bold text-xl">{{ wrong }}</div>
              <div class="text-sm">Wrong</div>
            </div>
          </div>
    <template #footer>
          <div class="flex flex-wrap items-center gap-2">
            <UButton @click="restartQuiz">Play Again</UButton>
          </div>
          </template>
    </UCard>
  </template>
  
  <script>
export default {
  props: {
    score: {
      type: Number,
      required: true,
    },
    totalQuestions: {
      type: Number,
      required: true,
    },
    wrong: {
      type: Number,
      required: true,
    },
  },
  computed: {
    scorePercentage() {
      return Math.round((this.score / this.totalQuestions) * 100)
    },
  },
  methods: {
    restartQuiz() {
      this.$emit('restart-quiz')
    },
  },
}
</script>