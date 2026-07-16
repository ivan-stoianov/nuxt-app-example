export interface CreateUserRequest {
    first_name: string
    last_name: string
    email: string
    password: string
}

export interface UpdateUserRequest {
    first_name: string
    last_name: string
    email: string
}

export interface User {
    id: number
    created_at: string
    updated_at: string
    active: boolean
    first_name: string
    last_name: string
    email: string
}

export interface UserQueryParams {
    active: boolean
}