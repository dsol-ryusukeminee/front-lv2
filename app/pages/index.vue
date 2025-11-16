<script setup lang="ts">
import type { Repo } from '~/types/github'

// コンポーネントのインポート
// (Nuxtの自動インポートが効くので本来は不要ですが、明示的に書くと関係性が分かりやすいです)
// import RepoList from '@/components/domain/github/RepoList'
// import BaseModal from '~/components/base/BaseModal.vue'

// --- 1. 状態管理 (State) ---
const searchQuery = ref('') // 検索ワード
const viewMode = ref<'grid' | 'list'>('grid') // 表示モード

// provide/inject
provide('viewMode', viewMode)

// --- 3. モーダル制御 (defineExposeへのアクセス) ---
const modalRef = ref() // BaseModalのインスタンスを取得
const selectedRepo = ref<Repo | null>(null)

const handleSelectRepo = (repo: Repo) => {
  selectedRepo.value = repo
  // 子コンポーネント(BaseModal)が公開している open() メソッドを直接叩く！
  modalRef.value?.open(repo)
}
</script>

<template>
  <div class="dashboard-page">

    <header class="header">
      <h1 class="title">Tech Trends Dashboard 🚀</h1>

      <div class="controls">
        <input v-model="searchQuery" placeholder="検索キーワード..." class="simple-input" />

        <div class="view-toggle">
          <button @click="viewMode = 'grid'" :class="{ active: viewMode === 'grid' }">Grid</button>
          <button @click="viewMode = 'list'" :class="{ active: viewMode === 'list' }">List</button>
        </div>
      </div>
    </header>

    <main class="content">
      <DomainRepoList @select="handleSelectRepo" />
    </main>

    <BaseModal ref="modalRef" title="リポジトリ詳細">
      <template #body v-if="selectedRepo">
        <p>{{ selectedRepo.description }}</p>
        <a :href="selectedRepo.html_url" target="_blank">GitHubで見る</a>
      </template>
    </BaseModal>

  </div>
</template>

<style scoped>
.dashboard-page {
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
  font-family: 'Inter', sans-serif;
}

.header {
  margin-bottom: 2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 1rem;
}

.title {
  font-size: 1.5rem;
  font-weight: bold;
  color: #334155;
}

.controls {
  display: flex;
  gap: 1rem;
}

.simple-input {
  padding: 0.5rem;
  border: 1px solid #ccc;
  border-radius: 4px;
}

.view-toggle button {
  padding: 0.5rem 1rem;
  border: 1px solid #ccc;
  background: white;
  cursor: pointer;
}

.view-toggle button.active {
  background: #3b82f6;
  color: white;
  border-color: #3b82f6;
}
</style>
