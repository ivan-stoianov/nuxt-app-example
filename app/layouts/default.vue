<template>
  <div>
    <AppHeader />
    <NuxtErrorBoundary>
        <slot />
        <template #error="{ error, clearError }">
            <div>{{ error.message }}</div>
            <button @click="clearError">
                Try again
            </button>
        </template>
    </NuxtErrorBoundary>
  </div>
</template>