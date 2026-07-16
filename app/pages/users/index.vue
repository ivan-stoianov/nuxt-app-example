<template>
    <div>
        <h1>List of users</h1>
        <p>
            <NuxtLink :to="{ name: 'users-create' }">
                Create new user
            </NuxtLink>
        </p>

        <table v-if="users?.length">
            <tbody>
                <tr v-for="user in users" :key="user.id">
                    <td>
                        <NuxtLink :to="{ name: 'users-id', params: { id: user.id } }">
                            {{ user.first_name }}
                        </NuxtLink>
                    </td>
                </tr>
            </tbody>
        </table>
    </div>
</template>

<script setup lang="ts">
import { UserApi } from '~/api/user.api'
import type { User } from "~/types/user"

definePageMeta({
    middleware: 'auth',
})

useSeoMeta({
    title: 'List of users',
})

const users = ref<User[]>()
const { data, error } = await UserApi.getPaginated()

if (data.value) {
    users.value = data.value.data
}

if (error.value) {
    throw createError({
        statusCode: error.value.statusCode,
        statusMessage: error.value.statusMessage,
    })
}
</script>