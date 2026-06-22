<script setup lang="ts">
import { UCard } from '#components'
import * as z from 'zod'
import CustomInput from '~/components/CustomInput.vue'
import { Mail } from 'lucide-vue-next'
import type { FormSubmitEvent } from '@nuxt/ui'
import { useRecoverService } from '~/services/useRecoverService'

const { requestRecoverEmail } = useRecoverService()

const schema = z.object({
  email: z.email('Email inválido'),
})

type Schema = z.output<typeof schema>

const state = reactive<Partial<Schema>>({
  email: '',
})

const formRef = ref()

const isFormValid = computed(() => {
  return state.email?.length && !formRef.value?.errors?.email
})

const { startTimer } = useTimerPage()
const router = useRouter()

const useAlert = useAlertStore()
const useLoading = useLoadingStore()
async function onSubmit(event: FormSubmitEvent<Schema>) {
  useLoading.loading = true
  if (!isFormValid.value) return

  try {
    const { data, error } = await requestRecoverEmail(event.data.email)

    if (error.value) {
      const errorMessage =
        error.value.data?.message || 'Ocorreu um erro ao recuperar a senha'
      useAlert.showAlert('Erro ao recuperar senha', errorMessage, 'error')
      return
    }

    if (data.value && !data.value.is_error) {
      useAlert.showAlert('Sucesso', data.value.message, 'success')
    }
    startTimer()
    router.push('/recuperar-senha-code')
  } catch (err) {
    useAlert.showAlert(
      'Erro',
      'Erro interno no servidor, tente novamente mais tarde',
      'error'
    )
  } finally {
    useLoading.loading = false
  }
}
</script>

<template>
  <div class="flex flex-col w-full h-full min-h-dvh bg-[var(--c-bg-page)] p-[20px] py-8">
    <UIHeaderBack title="Recuperar Senha" link="/login" />
    <div class="flex items-center justify-center h-full">
      <UCard class="w-full h-fit rounded-[15px] max-w-2xl">
        <UForm
          :schema="schema"
          :state="state"
          class="space-y-4"
          @submit="onSubmit"
        >
          <div class="flex flex-col items-center gap-1">
            <div class="bg-[var(--c-brand-medium)] rounded-[20px] p-3.5">
              <Mail :size="42" stroke-width="1" :color="'var(--c-bg-muted)'" />
            </div>
            <h1 class="text-[var(--c-text-primary)] font-semibold text-[18px]">
              Esqueceu sua senha?
            </h1>
            <p class="text-[var(--c-brand-medium)] text-[14px] font-medium text-center">
              Digite seu e-mail e enviaremos um <br />
              código para redefinir sua senha
            </p>
          </div>

          <UFormField label="Email" name="email" v-slot="{ error }">
            <CustomInput
              v-model="state.email"
              placeholder="seu@email.com"
              :error="!!error"
            />
          </UFormField>

          <button
            type="submit"
            class="font-extrabold text-[16px] w-full h-[50px] rounded-[15px] transition-colors duration-200"
            :class="
              isFormValid
                ? 'bg-[var(--c-text-heading)] text-white'
                : 'bg-[var(--c-text-heading)]/70 text-white/44'
            "
            :disabled="!isFormValid"
          >
            Enviar Código
          </button>

          <div class="mt-7">
            <p class="text-[var(--c-brand-dark)] text-[12px] font-medium text-center">
              Lembrou da senha?
              <NuxtLink to="/login" class="font-bold">Voltar ao login</NuxtLink>
            </p>
          </div>
        </UForm>
      </UCard>
    </div>
  </div>
</template>
