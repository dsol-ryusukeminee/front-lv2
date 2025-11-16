import type { Repo } from "~/types/github"

export function useRepoList() {
  const loading = useLoadingStore()

  const targetDate = ref(30)

  const { data, error, refresh, status } = useLazyFetch<Repo[]>('/api/github/trending', {

    query: {
      targetDate: targetDate
    },

    watch: [targetDate],

    key: `trending-repos-list-${targetDate}`,

    onRequest() {
      loading.show()
    },

    onResponse() {
      loading.hide()
    },

    onResponseError({ response }) {
      loading.hide()
      // エラーハンドリングの実装例
      console.error('Fetch Error:', response.status)
    }
  })

  return {
    repos: data,
    targetDate,
    error,
    status,
    handleRetry: () => refresh(),

    fetchTrendingRepos: refresh
  }
}
