import { ref } from 'vue'
import { sleep } from '../helpers/sleep'
import type { ChatMessage } from '../interfaces/chat-interfaces.interface'
import type { YesNoResponse } from '../interfaces/yes-no.interface'

export const useChat = () => {
  const messages = ref<ChatMessage[]>([])

  const getResponse = async (message: string) => {
    const resp = await fetch('https://yesno.wtf/api')
    const data = (await resp.json()) as YesNoResponse
    return data
  }

  const onMessage = async (text: string) => {
    if (text.trim().length === 0) return
    messages.value.push({
      id: new Date().getTime(),
      message: text,
      itsMine: true,
    })

    // Evaluar si termina con ?
    if (!text.trim().endsWith('?')) return
    await sleep(1.5)
    const { answer, image } = await getResponse(text)
    messages.value.push({
      id: new Date().getTime(),
      message: answer,
      itsMine: false,
      image,
    })
  }

  return {
    //Properties
    messages,
    //Methods
    onMessage,
  }
}
