<template>
  <section>
    <h3>Counter: {{ counter }}</h3>
    <h3>Square: {{ squareCounter }}</h3>

    <div>
      <button class="btn" @click="counter--">-1</button>
      <button class="btn" @click="counter++">+1</button>
    </div>
  </section>
</template>

<script lang="ts" setup>
import { useCounter } from '@/components/composables/useCounter'

interface Props {
  value: number
}

const props = defineProps<Props>()
const { counter, squareCounter } = useCounter(10)

// const squareCounter = computed(() => counter.value * counter.value)
</script>

<style scoped>
@import '@/style.css';
.btn {
  @apply p-4 bg-blue-500 text-white rounded hover:bg-blue-700 mr-2;
}
</style>
