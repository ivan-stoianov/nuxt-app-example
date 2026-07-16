<template>
    <div>
        <h1>Edit user profile</h1>
    </div>
</template>

<script setup lang="ts">
import { UserApi } from '~/api/user.api';
import type { User } from '~/types';

definePageMeta({
    middleware: 'auth',
})

const route = useRoute()
const userId = computed(() => parseInt(route.params.id as string))
const user = ref<User>()

const { data, error } = await UserApi.findById(userId.value)

if (data.value) {
    user.value = data.value.data
}

if (error.value) {
    throw createError({
        statusCode: error.value.statusCode,
        statusMessage: error.value.statusMessage,
    })
}
</script>