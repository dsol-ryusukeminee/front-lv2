import { defineStore } from 'pinia'

export const useLoadingStore = defineStore('loading', () => {
  // 状態 (State)
  const isLoading = ref(false)
  const message = ref('Loading...')

  // 操作 (Actions)
  // 任意のメッセージでローディングを開始
  const show = (msg: string = 'Loading...') => {
    message.value = msg
    isLoading.value = true
  }

  // ローディングを終了
  const hide = () => {
    isLoading.value = false
    message.value = 'Loading...' // リセット
  }

  return {
    isLoading,
    message,
    show,
    hide
  }
})
