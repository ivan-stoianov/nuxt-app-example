export interface AuthCredentials {
    email: string
    password: string
    device_name: string
}

export interface AuthUser {
    id: number
    first_name: string
    last_name: string
    email: string
}

export interface LoginApiResponse {
    token: string
}