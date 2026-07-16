<template>
    <div>
        <h1>Home page</h1>
        <nav>
            <NuxtLink :to="{ name: 'users' }">
                Users
            </NuxtLink>
        </nav>
    </div>
</template>

<script setup lang="ts">
definePageMeta({
    middleware: 'auth',
})
</script>