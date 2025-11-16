// server/api/github/trending.ts
import { Repo, GithubSearchResponse } from '~/types/github' // さっき作った型
import { querySchema } from '~~/server/types/trendings'



export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig()
  // githubのpatを取得
  const token = config.githubToken

  // queryパラメータを取得
  const query = await getValidatedQuery(event, (body) => querySchema.parse(body))

  const data = await $fetch<GithubSearchResponse>('https://api.github.com/search/repositories', {
    params: {
      q: `created:>${query.targetDate} sort:stars`,
      per_page: 10
    },
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: 'application/vnd.github+json',
      'User-Agent': 'Nuxt-Tech-Trends-App'
    }
  })

  return data.items
})
