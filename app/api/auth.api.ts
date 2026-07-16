import type { AsyncData } from '#app'
import type { FetchError } from 'ofetch'
import type { AuthCredentials, LoginApiResponse, AuthUser } from '~/types/auth'

export const AuthApi = {

    /**
     * Login
     *
     * @param fields
     */
    async login(fields: AuthCredentials) {
        const response = await useApiFetch('/api/login', {
            method: 'POST',
            body: fields,
        })

        return response as AsyncData<{ data: LoginApiResponse}, FetchError>
    },

    /**
     * Logout
     *
     * @param fields
     */
    async logout() {
        return await useApiFetch('/api/logout', {
            method: 'POST',
        })
    },

    /**
     * Fetch auth user
     */
    async user() {
        const response = await useApiFetch('/api/user')

        return response as AsyncData<{ data: AuthUser }, FetchError>
    },
}
