<template>
  <div ref="chatRef" class="flex-1 overflow-y-auto p-4">
    <div class="flex flex-col space-y-2">
      <!-- Messages go here -->
      <ChatBubble v-for="message in messages" :key="message.id" v-bind="message" />
    </div>
  </div>
</template>
<script setup lang="ts">
import ChatBubble from '@/components/chats/ChatBubble.vue'
import { ref, watch } from 'vue'
import type { ChatMessage } from '../interfaces/chat-interfaces.interface'

interface Props {
  messages: ChatMessage[]
}

const message = defineProps<Props>()

const chatRef = ref<HTMLDivElement | null>(null)

watch(message.messages, () => {
  setTimeout(() => {
    console.log('Messages updated:', message.messages.length)
    console.log('Valor del chat: ', chatRef.value)
    chatRef.value?.scrollTo({ top: chatRef.value.scrollHeight, behavior: 'smooth' })
  }, 100)
})
</script>
