<script setup lang="ts">
import type { Repo } from '@/types/github'
import BaseCard from '@/components/base/BaseCard.vue'


// 1. 親(DashboardPage)から表示モード設定をInject
// デフォルト値として 'grid' を設定し、Provide忘れを防ぐ
const viewMode = inject<Ref<'grid' | 'list'>>('viewMode', ref('grid'))

// 2. イベント定義 (詳細クリック時)
const emit = defineEmits<{
  (e: 'select', repo: Repo): void
}>()


// 月間のトレンドを取得するために日付を定義する
const date = new Date()
date.setDate(date.getDate() - 30)
const targetDate = date.toISOString().split('T')[0]

// 3. データ取得 (Nuxt Server API経由)
// useLazyFetchを使うことで、ナビゲーションをブロックせずに「読み込み中」を表示できる
const { data: repos, status, error, refresh } = await useLazyFetch<Repo[]>(`/api/github/trending?targetDate=${targetDate}`, {
  // 必要ならキャッシュの設定などをここに記述
  server: false // クライアントサイドでの実行を明示（SSR不可避な場合はtrue）
})

console.log(repos.value)
console.log(status.value)
console.log(error.value)

// ステータス判定用 computed
const isLoading = computed(() => status.value === 'pending')

// リトライ用関数
const handleRetry = () => refresh()
</script>

<template>
  <div class="repo-list-container">

    <div v-if="isLoading" class="loading-state">
      <p>GitHubからトレンドを取得中...</p>
    </div>

    <div v-else-if="error" class="error-state">
      <p>データの取得に失敗しました。</p>
      <button @click="handleRetry" class="retry-btn">再試行</button>
    </div>

    <div v-else class="list-wrapper" :class="{ 'is-grid': viewMode === 'grid', 'is-list': viewMode === 'list' }">
      <BaseCard v-for="repo in repos" :key="repo.id" class="repo-card">
        <template #header>
          <div class="card-header">
            <img :src="repo.owner.avatar_url" :alt="repo.owner.login" class="avatar" />
            <span class="repo-name">{{ repo.full_name }}</span>
          </div>
        </template>

        <template #body>
          <p class="description">{{ repo.description || 'No description provided.' }}</p>
          <div class="tags">
            <span class="lang-tag" v-if="repo.language">🔵 {{ repo.language }}</span>
          </div>
        </template>

        <template #footer>
          <div class="card-footer">
            <span class="stars">⭐ {{ repo.stargazers_count }}</span>
            <button class="detail-btn" @click="emit('select', repo)">
              詳細を見る
            </button>
          </div>
        </template>
      </BaseCard>
    </div>
  </div>
</template>

<style scoped>
/* 簡易的なスタイリング (Tailwindなら不要) */
.list-wrapper {
  display: grid;
  gap: 1rem;
}

/* Gridモード: 3列表示 */
.list-wrapper.is-grid {
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
}

/* Listモード: 1列表示 */
.list-wrapper.is-list {
  grid-template-columns: 1fr;
}

.avatar {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  margin-right: 8px;
}

/* ...その他装飾 ... */
</style>
