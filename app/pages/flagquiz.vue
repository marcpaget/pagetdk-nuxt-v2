<template>
  <UContainer class="min-h-[calc(100dvh-var(--ui-header-height))]">
    <div>
      <div class="flex justify-center pt-6">
        <USelect
          v-model="locale"
          :items="languages"
          class="w-40"
          aria-label="Language"
        />
      </div>
      <QuizLogic
        v-if="quizState === 'in-progress'"
        :key="locale"
        @quiz-completed="endQuiz"
        :number-of-questions="numberOfQuestions"
        :locale="locale"
      />
    <QuizEnd
      v-if="quizState === 'ended'"
      :score="finalScore"
      :total-questions="numberOfQuestions"
      :wrong="wrongAnswers"
      @restart-quiz="resetQuiz"
    />
    </div>
  </UContainer>
</template>

<script>
export default {
  data() {
    return {
      quizState: 'in-progress', // 'not-started', 'in-progress', 'ended'
      finalScore: 0,
      wrongAnswers: 0,
      numberOfQuestions: 10,
      locale: 'da',
      languages: [
        { label: 'Dansk', value: 'da' },
        { label: 'English', value: 'en' },
      ],
    }
  },
  methods: {
    endQuiz(result) {
      this.finalScore = result.score
      this.wrongAnswers = result.wrong
      this.quizState = 'ended'
    },
    resetQuiz() {
      this.quizState = 'in-progress'
    },
  },
}
</script>
