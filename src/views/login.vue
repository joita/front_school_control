<template>
  <v-app>
    <v-main class="d-flex align-center justify-center bg-cover bg-center" style="min-height: 100vh; background-image: url('https://images.unsplash.com/photo-1588072432836-e10032774350?auto=format&fit=crop&w=1600&q=80');">
      <v-container class="pa-4" style="max-width: 400px;">
        <v-card elevation="12" class="pa-6 rounded-lg" style="background-color: rgba(255, 255, 255, 0.95);">
          <v-card-title class="text-h6 text-center font-weight-bold mb-4">Iniciar Sesión</v-card-title>

          <v-form @submit.prevent="handleLogin" ref="form">
            <v-text-field
              v-model="email"
              label="Correo"
              type="email"
              prepend-inner-icon="mdi-email"
              variant="outlined"
              density="comfortable"
              class="mb-3"
              required
            />
            <v-text-field
              v-model="password"
              label="Contraseña"
              type="password"
              prepend-inner-icon="mdi-lock"
              variant="outlined"
              density="comfortable"
              class="mb-4"
              required
            />
            <v-btn
              color="primary"
              type="submit"
              block
              size="large"
              :loading="loading"
            >
              Ingresar
            </v-btn>
          </v-form>

          <v-alert
            v-if="error"
            type="error"
            class="mt-4"
            variant="tonal"
            density="comfortable"
          >
            {{ error }}
          </v-alert>
        </v-card>
      </v-container>
    </v-main>
  </v-app>
</template>

<script setup>
import { ref } from 'vue'
import { login } from '@/services/auth'
import { useRouter } from 'vue-router'

const email = ref('')
const password = ref('')
const loading = ref(false)
const error = ref('')
const router = useRouter()

async function handleLogin() {
  loading.value = true
  error.value = ''
  try {
    await login(email.value, password.value)
    router.push('/dashboard')
  } catch (err) {
    error.value = 'Correo o contraseña inválidos'
  } finally {
    loading.value = false
  }
}
</script>
