/**
 * GitHub API関連の型定義
 * Docs: https://docs.github.com/ja/rest/search/search?apiVersion=2022-11-28
 */

// リポジトリのオーナー情報
export interface GithubOwner {
  login: string       // ユーザー名 (例: nuxt)
  id: number
  avatar_url: string  // アイコン画像URL
  html_url: string    // ユーザーページへのリンク
  type: 'User' | 'Organization'
}

// リポジトリ情報の本体
export interface Repo {
  id: number
  node_id: string
  name: string        // リポジトリ名 (例: nuxt)
  full_name: string   // フルネーム (例: nuxt/nuxt)
  private: boolean
  owner: GithubOwner
  html_url: string    // リポジトリURL
  description: string | null // 説明文 (nullの場合あり)
  fork: boolean
  url: string         // API URL

  // 日付関連 (ISO 8601 string)
  created_at: string
  updated_at: string
  pushed_at: string

  homepage: string | null // 公式サイトURL (nullの場合あり)
  size: number
  stargazers_count: number // スター数
  watchers_count: number
  language: string | null  // 主要言語 (nullの場合あり)

  forks_count: number
  open_issues_count: number

  // トピック (タグ)
  topics: string[]

  // ライセンス情報 (nullの場合あり)
  license: {
    key: string
    name: string
    spdx_id: string
    url: string | null
  } | null
}

// GitHub Search APIのレスポンス型
// { "total_count": 123, "items": [...] } の形式で返ってきます
export interface GithubSearchResponse {
  total_count: number
  incomplete_results: boolean
  items: Repo[]
}
