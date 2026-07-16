import { defineNuxtRouteMiddleware } from '#imports'

export default defineNuxtRouteMiddleware((_) => {
    const config = useAppConfig()
    const authStore = useAuthStore()

    if (authStore.guest) {
        return navigateTo(config.auth.loginUrl)
    }
})
