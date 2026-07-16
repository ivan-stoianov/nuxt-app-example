import { defineNuxtRouteMiddleware } from '#imports'

export default defineNuxtRouteMiddleware((_) => {
    const { auth } = useAppConfig()
    const authStore = useAuthStore()

    if (authStore.loggedIn) {
        return navigateTo(auth.homeUrl)
    }
})
