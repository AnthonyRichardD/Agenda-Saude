<script setup lang="ts">
import { Home, Bell, Calendar, User } from 'lucide-vue-next'

const router = useRouter()
</script>

<template>
  <nav
    class="fixed bottom-0 left-0 right-0 z-50 max-w-md mx-auto bg-[var(--c-border-subtle)] border-t border-gray-200"
  >
    <div class="flex justify-around items-center h-[60px]">
      <div class="flex-1 h-full">
        <NuxtLink
          :class="
            router.currentRoute.value.fullPath === '/home'
              ? '!bg-[var(--c-border-default)] !text-[var(--c-brand-dark)]'
              : ''
          "
          to="/home"
          class="flex flex-col justify-center items-center h-full w-full text-[var(--c-brand-medium)] hover:text-[var(--c-brand-dark)] active:text-[var(--c-brand-darker)] hover:bg-[var(--c-border-default)] active:bg-[var(--c-border-card)] transition-all duration-200"
        >
          <Home :size="20" />
          <span class="text-xs">Início</span>
        </NuxtLink>
      </div>

      <div class="flex-1 h-full">
        <NuxtLink
          to="/consultas"
          :class="
            router.currentRoute.value.fullPath === '/consultas'
              ? '!bg-[var(--c-border-default)] !text-[var(--c-brand-dark)]'
              : ''
          "
          class="flex flex-col justify-center items-center h-full w-full text-[var(--c-brand-medium)] hover:text-[var(--c-brand-dark)] active:text-[var(--c-brand-darker)] hover:bg-[var(--c-border-default)] active:bg-[var(--c-border-card)] transition-all duration-200"
        >
          <Calendar :size="20" />
          <span class="text-xs">Consultas</span>
        </NuxtLink>
      </div>

      <div class="flex-1 h-full">
        <NuxtLink
          class="flex flex-col justify-center items-center h-full w-full text-[var(--c-brand-medium)] hover:text-[var(--c-brand-dark)] active:text-[var(--c-brand-darker)] hover:bg-[var(--c-border-default)] active:bg-[var(--c-border-card)] transition-all duration-200"
        >
          <Bell :size="20" />
          <span class="text-xs">Notificações</span>
        </NuxtLink>
      </div>

      <div class="flex-1 h-full">
        <NuxtLink
          to="/perfil"
          :class="
            router.currentRoute.value.fullPath === '/perfil'
              ? '!bg-[var(--c-border-default)] !text-[var(--c-brand-dark)]'
              : ''
          "
          class="flex flex-col justify-center items-center h-full w-full text-[var(--c-brand-medium)] hover:text-[var(--c-brand-dark)] active:text-[var(--c-brand-darker)] hover:bg-[var(--c-border-default)] active:bg-[var(--c-border-card)] transition-all duration-200"
        >
          <User :size="20" />
          <span class="text-xs">Perfil</span>
        </NuxtLink>
      </div>
    </div>
  </nav>
</template>
