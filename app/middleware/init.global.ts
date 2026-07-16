import { defineNuxtRouteMiddleware } from '#imports'

export default defineNuxtRouteMiddleware(async (_) => {
    const appStore = useAppStore()
    const authStore = useAuthStore()

    if (appStore.initialized) {
        return
    }

    try {
        await authStore.fetchUser()

        appStore.initialized = true
    } catch {
        //
    }
})
