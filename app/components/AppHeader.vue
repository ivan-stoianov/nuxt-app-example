<template>
    <div>
        <button type="button" @click="handleLogout">
            Logout
        </button>
    </div>
</template>

<script setup lang="ts">
const { auth } = useAppConfig()
const authStore = useAuthStore()

const handleLogout = async () => {
    await authStore.logout()
    await navigateTo(auth.loginUrl)
}
</script>