<template>
  <v-app>
    <!-- Menú lateral -->
    <v-navigation-drawer v-model="drawer" app color="primary" dark :permanent="true" :rail="isCollapsed">
      <v-list>
        <v-list-item>
          <v-list-item-content>
            <v-list-item-title class="text-h6">
              <span v-if="!isCollapsed">Panel</span>
            </v-list-item-title>
          </v-list-item-content>
        </v-list-item>

        <v-divider></v-divider>

        <v-list-item link>
          <v-list-item-icon><v-icon>mdi-home</v-icon></v-list-item-icon>
          <v-list-item-title v-if="!isCollapsed">Inicio</v-list-item-title>
        </v-list-item>

        <v-list-item link>
          <v-list-item-icon><v-icon>mdi-account-group</v-icon></v-list-item-icon>
          <v-list-item-title v-if="!isCollapsed">Estudiantes</v-list-item-title>
        </v-list-item>

        <v-list-item link @click="handleLogout">
          <v-list-item-icon><v-icon>mdi-logout</v-icon></v-list-item-icon>
          <v-list-item-title v-if="!isCollapsed">Cerrar sesión</v-list-item-title>
        </v-list-item>
      </v-list>
    </v-navigation-drawer>

    <!-- Contenido principal -->
    <v-main class="bg-grey-lighten-4">
      <!-- Botón para colapsar menú -->
      <v-toolbar flat color="white">
        <v-btn icon @click="toggleDrawer">
          <v-icon>{{ isCollapsed ? 'mdi-menu-open' : 'mdi-menu' }}</v-icon>
        </v-btn>
        <v-toolbar-title>Dashboard</v-toolbar-title>
      </v-toolbar>

      <v-container fluid class="pa-6">
        <v-row>
          <v-col cols="12">
            <h2 class="text-h5 mb-4">Bienvenido, {{ user?.name }}</h2>
          </v-col>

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
      </v-container>
    </v-main>
  </v-app>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { getUser, logout } from '@/services/auth'
import { useRouter } from 'vue-router'
//import { getAlumnos } from '@/services/alumnos'

const drawer = ref(true)
const isCollapsed = ref(false)

const toggleDrawer = () => {
  isCollapsed.value = !isCollapsed.value
}

const user = ref(null)
const totalAlumnos = ref(0)
const router = useRouter()

onMounted(async () => {
  try {
    user.value = await getUser()
    //const res = await getAlumnos()
    //totalAlumnos.value = res.data.length
    totalAlumnos.value = 100 // Simulación de total de alumnos
  } catch (e) {
    router.push('/login')
  }
})

async function handleLogout() {
  await logout()
  router.push('/login')
}
</script>
