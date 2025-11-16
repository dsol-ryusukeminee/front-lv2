<script setup lang="ts">

interface Props {
  loading?: boolean // ローディング状態かどうか
}

// デフォルト値を設定 (withDefaultsはVue 3.3+なら分割代入で書けますが、明示的に書くスタイルでいきます)
withDefaults(defineProps<Props>(), {
  loading: false
})
</script>

<template>
  <article class="base-card" :class="{ 'is-loading': loading }">

    <div v-if="loading" class="skeleton-wrapper">
      <div class="skeleton header-skeleton"></div>
      <div class="skeleton text-skeleton" style="width: 80%"></div>
      <div class="skeleton text-skeleton" style="width: 60%"></div>
      <div class="skeleton footer-skeleton"></div>
    </div>

    <div v-else class="content-wrapper">
      <header v-if="$slots.header" class="card-header">
        <slot name="header" />
      </header>

      <div class="card-body">
        <slot name="body" />
      </div>

      <footer v-if="$slots.footer" class="card-footer">
        <slot name="footer" />
      </footer>
    </div>
  </article>
</template>

<style scoped>
/* --- カードの基本構造 --- */
.base-card {
  background-color: #ffffff;
  border: 1px solid #e2e8f0;
  /* Slate-200 */
  border-radius: 12px;
  overflow: hidden;
  transition: all 0.2s ease-out;
  display: flex;
  flex-direction: column;
  height: 100%;
  position: relative;
}

/* ホバー時のタクタイル感（少し浮き上がる） */
.base-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
  border-color: #cbd5e1;
  /* Slate-300 */
}

/* --- 内部レイアウト --- */
.content-wrapper {
  display: flex;
  flex-direction: column;
  height: 100%;
  padding: 1.5rem;
}

.card-header {
  margin-bottom: 1rem;
  font-weight: 600;
  font-size: 1.125rem;
  color: #1e293b;
}

.card-body {
  flex-grow: 1;
  /* フッターを底に押し下げる */
  color: #475569;
  font-size: 0.95rem;
  line-height: 1.6;
}

.card-footer {
  margin-top: 1.5rem;
  padding-top: 1rem;
  border-top: 1px solid #f1f5f9;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

/* --- スケルトンローディングのアニメーション --- */
.skeleton-wrapper {
  padding: 1.5rem;
  animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}

.skeleton {
  background-color: #f1f5f9;
  border-radius: 4px;
  margin-bottom: 1rem;
}

.header-skeleton {
  height: 2rem;
  width: 50%;
  margin-bottom: 1.5rem;
}

.text-skeleton {
  height: 1rem;
}

.footer-skeleton {
  height: 2rem;
  width: 30%;
  margin-top: auto;
}

@keyframes pulse {

  0%,
  100% {
    opacity: 1;
  }

  50% {
    opacity: 0.5;
  }
}

/* ダークモード対応（必要であれば） */
@media (prefers-color-scheme: dark) {
  .base-card {
    background-color: #1e293b;
    border-color: #334155;
    color: #f8fafc;
  }

  .card-header {
    color: #f1f5f9;
  }

  .card-body {
    color: #cbd5e1;
  }

  .card-footer {
    border-top-color: #334155;
  }

  .skeleton {
    background-color: #334155;
  }
}
</style>
