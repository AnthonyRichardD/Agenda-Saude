<script setup lang="ts">
import { usePatientService } from '~/services/usePatientService'

definePageMeta({
  middleware: ['auth'],
})
const auth = useAuthStore()
const user = ref(auth.getUser())

const patientService = usePatientService()
const getPatient = async () => {
  const { data, error } = await patientService.showMe()

  if (error.value) {
    console.error(error.value.message)
    return
  }
  if (data.value) {
    user.value = data.value
  }
}

await getPatient()

const handleFetchUser = async (data: IAuthUser) => {
  user.value = data
}
</script>

<template>
  <div class="w-full bg-[var(--c-bg-page)] min-h-full p-[20px]">
    <UIHeaderBack title="Meus Perfil" link="/home" />
    <div class="w-full flex flex-col items-center justify-center">
      <PerfilPhoto />
      <h1 class="text-[var(--c-text-primary)] text-[16px] font-medium">
        {{ user?.full_name }}
      </h1>
      <p class="text-[var(--c-text-muted-soft)] text-[14px] font-medium mb-4">
        {{ formatCpf(user?.cpf) }}
      </p>
    </div>
    <div class="w-full space-y-[26px]">
      <PerfilFormDados @update-user-data="handleFetchUser" :patient="user" />

      <PerfilFormNotification />

      <PerfilFormAcessibilidade />

      <div class="w-full bg-[var(--c-bg-card)] rounded-[15px] border-2 border-[var(--c-border-subtle)]">
        <NuxtLink
          to="/perfil/enderecos"
          class="flex justify-start items-center gap-2 w-full py-2 px-5 cursor-pointer"
        >
          <LucideMapPin :size="18" :color="'var(--c-text-primary)'" />
          <span class="text-[var(--c-text-primary)] text-[14px] font-medium">
            Meus Endereços
          </span>
        </NuxtLink>
        <button
          class="flex justify-start items-center gap-2 border w-full py-2 px-5 cursor-pointer border-y border-x-0 border-[var(--c-border-default)]"
          type="button"
        >
          <LucideUser :size="18" :color="'var(--c-text-primary)'" />
          <span class="text-[var(--c-text-primary)] text-[14px] font-medium">
            Alterar Senha
          </span>
        </button>
        <button
          type="button"
          class="flex justify-start items-center gap-2 w-full py-2 px-5 cursor-pointer"
          @click="auth.logout()"
        >
          <LucideLogOut :size="18" :color="'var(--c-text-primary)'" />
          <span class="text-[var(--c-text-primary)] text-[14px] font-medium">
            Sair da Conta
          </span>
        </button>
      </div>
    </div>
  </div>
</template>
