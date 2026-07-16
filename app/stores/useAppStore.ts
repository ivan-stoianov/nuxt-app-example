import { defineStore } from '#imports'

interface State {
    initialized: boolean
}

export const useAppStore = defineStore('appStore', {
    state: () => <State>({
        initialized: false,
    }),
})
