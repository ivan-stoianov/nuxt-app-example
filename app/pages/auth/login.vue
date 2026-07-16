<template>
    <div>
        <h1>Sign in</h1>
        <form action="" @submit.prevent="handleSubmit">
            <div>
                <label for="email">Email</label>
                <input v-model="form.email" type="email" name="email">
            </div>
            <div>
                <label for="password">Password</label>
                <input v-model="form.password" type="password"  name="password">
            </div>
            <button type="submit">
                Sign in
            </button>
        </form>
    </div>
</template>

<script setup lang="ts">
import type { AuthCredentials } from '~/types'

definePageMeta({
    middleware: 'guest',
    layout: 'guest',
})

useSeoMeta({
    title: 'Sign in'
})

const form = ref<AuthCredentials>({
    email: '',
    password: '',
    device_name: 'web',
})
const authStore = useAuthStore()
const { auth } = useAppConfig()

const handleSubmit = async () => {
    try {
        await authStore.login(form.value)
        await authStore.fetchUser()
        console.log(authStore.loggedIn)
        await navigateTo(auth.homeUrl)
    } catch {
        //
    }
}
</script>