<script setup lang="ts">
// さっき作ったStoreを読み込む
const loadingStore = useLoadingStore()
</script>

<template>
  <Teleport to="body">
    <Transition name="fade">
      <div v-if="loadingStore.isLoading" class="loading-overlay">
        <div class="loading-content">
          <div class="spinner"></div>
          <p class="loading-text">{{ loadingStore.message }}</p>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.loading-overlay {
  position: fixed;
  inset: 0;
  /* top:0; left:0; right:0; bottom:0; と同じ */
  background: rgba(255, 255, 255, 0.8);
  /* 背景を少し透けさせる */
  backdrop-filter: blur(4px);
  /* すりガラス効果 */
  z-index: 9999;
  /* 最前面！ */
  display: flex;
  justify-content: center;
  align-items: center;
}

.spinner {
  width: 40px;
  height: 40px;
  border: 4px solid #e2e8f0;
  border-top-color: #3b82f6;
  /* Primary Color */
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
  margin: 0 auto 1rem;
}

.loading-text {
  color: #334155;
  font-weight: bold;
  font-size: 1.1rem;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

/* フェードアニメーション */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
