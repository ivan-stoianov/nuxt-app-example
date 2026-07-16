<template>
    <div>
        <h1>Create new user</h1>
        <p>
            <NuxtLink :to="{ name: 'users' }">
                Back to users
            </NuxtLink>
        </p>
    </div>
</template>

<script setup lang="ts">
definePageMeta({
    middleware: 'auth',
})
</script>