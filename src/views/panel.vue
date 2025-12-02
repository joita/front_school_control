<template>
  <v-container class="pa-2">
    <v-card class="rounded-lg" elevation="1" variant="flat">
      <v-card-title>Bienvenido {{ user?.name }} Panel de Control</v-card-title>
      <v-card-text>
        Bienvenido al panel de control. Aquí puedes ver un resumen de las estadísticas principales.
      </v-card-text>
      <v-row>
        <!-- Tarjeta de estadística -->
        <v-col cols="12" sm="6" md="4">
          <v-card elevation="2" class="pa-4">
            <div class="d-flex align-center justify-space-between">
              <div>
                <h3 class="text-h6 font-weight-medium">Alumnos registrados</h3>
                <p class="text-h4 font-weight-bold">{{ totalAlumnos }}</p>
              </div>
              <v-icon size="48" color="primary">mdi-account-school</v-icon>
            </div>
          </v-card>
        </v-col>
      </v-row>
    </v-card>
  </v-container>
</template>
<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'

const user = ref(null)
const totalAlumnos = ref(0)
const router = useRouter()

onMounted(async () => {
  try {
    totalAlumnos.value = 100 // Simulación de total de alumnos
  } catch (e) {
    router.push('/login')
  }
})

</script>
