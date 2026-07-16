import { useRuntimeConfig, useFetch, useCookie } from '#imports'
import type { UseFetchOptions } from '#app'
import { AUTH_TOKEN_NAME } from '~/utils/auth.utils'

export const useApiFetch = async (url: string, options = {}) => {
  const config = useRuntimeConfig()
  const token = useCookie(AUTH_TOKEN_NAME)

  const headers: { [key: string]: string } = {
    Accept: 'application/json',
  }

  if (token.value) {
    headers['Authorization'] = `Bearer ${token.value}`
  }

  const httpOptions: UseFetchOptions<unknown> = {
    baseURL: config.public.api.baseUrl,
    credentials: 'include',
    headers: headers,
    ...options,
  }

  return useFetch(url, httpOptions)
}
