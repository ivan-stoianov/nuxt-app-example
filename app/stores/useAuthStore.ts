import type { AuthCredentials, AuthUser } from '~/types/auth';
import { defineStore } from '#imports'
import { AuthApi } from '~/api/auth.api'
import { AUTH_TOKEN_NAME, AUTH_TOKEN_MAX_AGE } from '~/utils/auth.utils'

interface State {
    loggedIn: boolean
    user: AuthUser | null
}

export const useAuthStore = defineStore('authStore', {
    state: () => <State>({
        loggedIn: false,
        user: null,
    }),

    getters: {
        isLoggedIn(state: State): boolean {
            return state.loggedIn
        },
        check(state: State): boolean {
            return state.loggedIn
        },
        guest(state: State): boolean {
            return !state.loggedIn
        },
    },

    actions: {
        async login(credentials: AuthCredentials) {
            const response = await AuthApi.login(credentials)

            if (response.data.value) {
                const token = useCookie<string | null>(AUTH_TOKEN_NAME, {
                    default: () => null,
                    maxAge: AUTH_TOKEN_MAX_AGE,
                })

                token.value = response.data.value.data.token
            }

            return response
        },

        async fetchUser() {
            const response = await AuthApi.user()

            if (response.data.value) {
                this.user = response.data.value.data
                this.loggedIn = true
            }

            return response
        },

        async logout() {
            const response = await AuthApi.logout()

            if (response.data.value) {
                const token = useCookie(AUTH_TOKEN_NAME)

                token.value = null
                this.loggedIn = false
                this.user = null
            }

            return response
        },

        softLogout() {
            const token = useCookie(AUTH_TOKEN_NAME)

            token.value = null
            this.loggedIn = false
            this.user = null
        },
    },
})
