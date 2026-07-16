import type { AsyncData } from '#app'
import type { FetchError } from 'ofetch'
import type { CreateUserRequest, UpdateUserRequest, User, UserQueryParams } from '~/types/user'

export const UserApi = {

    /**
     * Get paginated users list.
     *
     * @param object queryParams
     */
    async getPaginated(queryParams?: UserQueryParams) {
        const response = await useApiFetch('/api/users', {
            query: queryParams,
        })

        return response as AsyncData<{ data: User[] }, FetchError>
    },

    /**
     * Find user by id.
     *
     * @param userId
     */
    async findById(userId: number) {
        const response = await useApiFetch(`/api/users/${userId}`)

        return response as AsyncData<{ data: User }, FetchError>
    },

    /**
     * Register new user.
     *
     * @param fields
     */
    async create(fields: CreateUserRequest) {
        return await useApiFetch('/api/users', {
            method: 'POST',
            body: fields,
        })
    },

    /**
     * Update user
     *
     * @param user
     * @param fields
     */
    async update(user: User, fields: UpdateUserRequest) {
        return await useApiFetch(`/api/users/${user.id}`, {
            method: 'PATCH',
            body: fields,
        })
    },

    /**
     * Change user password.
     *
     * @param user
     * @param password
     */
    async changePassword(user: User, password: string) {
        return await useApiFetch(`/api/users/${user.id}`, {
            method: 'PATCH',
            body: {
                password: password,
            },
        })
    },

    /**
     * Delete user
     *
     * @param user
     */
    async deleteById(user: User) {
        return await useApiFetch(`/api/users/${user.id}`, {
            method: 'DELETE',
        })
    },
}
