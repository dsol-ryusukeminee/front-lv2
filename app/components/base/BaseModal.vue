<script setup lang="ts">
/**
 * BaseModal.vue
 * defineExpose を使って制御する汎用モーダル
 * Teleport を使って body 直下にレンダリングします
 */

// 1. 内部状態
const isOpen = ref(false)
const modalData = ref<any>(null) // 開くときに渡されたデータを保持する

// 2. 制御メソッド (これらを公開します)
const open = (data?: any) => {
  modalData.value = data
  isOpen.value = true
  // 背景スクロール固定などの処理を入れるならココ
  document.body.style.overflow = 'hidden'
}

const close = () => {
  isOpen.value = false
  // データはアニメーション終了後に消すのが理想ですが、今回は簡易的に
  setTimeout(() => {
    modalData.value = null
  }, 300)
  document.body.style.overflow = ''
}

// 3. 外部公開 (親コンポーネントから ref.value.open() で呼べるようになる)
defineExpose({
  open,
  close
})

// Escキーで閉じるためのイベントリスナー
const handleKeydown = (e: KeyboardEvent) => {
  if (e.key === 'Escape' && isOpen.value) {
    close()
  }
}

onMounted(() => window.addEventListener('keydown', handleKeydown))
onUnmounted(() => window.removeEventListener('keydown', handleKeydown))
</script>

<template>
  <Teleport to="body">
    <Transition name="modal">
      <div v-if="isOpen" class="modal-overlay" @click.self="close">

        <div class="modal-container" role="dialog" aria-modal="true">

          <header class="modal-header">
            <h2 class="title">
              <slot name="title">詳細情報</slot>
            </h2>
            <button class="close-btn" @click="close" aria-label="閉じる">
              ✕
            </button>
          </header>

          <div class="modal-body">
            <slot name="body" :data="modalData">
              <p v-if="modalData">{{ modalData }}</p>
            </slot>
          </div>

          <footer v-if="$slots.footer" class="modal-footer">
            <slot name="footer" :data="modalData" :close="close" />
          </footer>

        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
/* --- レイアウト --- */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(15, 23, 42, 0.6);
  /* Slate-900 with opacity */
  backdrop-filter: blur(4px);
  /* すりガラス効果 */
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 9999;
}

.modal-container {
  background: white;
  width: 90%;
  max-width: 600px;
  max-height: 85vh;
  border-radius: 16px;
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

/* --- 各セクション --- */
.modal-header {
  padding: 1rem 1.5rem;
  border-bottom: 1px solid #e2e8f0;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.title {
  font-size: 1.25rem;
  font-weight: 700;
  color: #1e293b;
  margin: 0;
}

.close-btn {
  background: transparent;
  border: none;
  font-size: 1.5rem;
  cursor: pointer;
  color: #64748b;
  padding: 0.5rem;
  border-radius: 50%;
  line-height: 1;
  transition: background 0.2s;
}

.close-btn:hover {
  background-color: #f1f5f9;
  color: #ef4444;
}

.modal-body {
  padding: 1.5rem;
  overflow-y: auto;
  color: #334155;
  line-height: 1.6;
}

.modal-footer {
  padding: 1rem 1.5rem;
  border-top: 1px solid #e2e8f0;
  background-color: #f8fafc;
  display: flex;
  justify-content: flex-end;
  gap: 0.5rem;
}

/* --- アニメーション (Transition) --- */
/* 表示・非表示のトランジション */
.modal-enter-active,
.modal-leave-active {
  transition: opacity 0.3s ease;
}

.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}

/* コンテナのズームイン・アウト */
.modal-enter-active .modal-container,
.modal-leave-active .modal-container {
  transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
  /* 少しバウンドさせる */
}

.modal-enter-from .modal-container,
.modal-leave-to .modal-container {
  transform: scale(0.95) translateY(10px);
}
</style>
