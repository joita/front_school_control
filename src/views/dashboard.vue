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

        <v-list-item
          link
          :to="{ name: 'Panel' }"
          prepend-icon="mdi-shield-home"
        >
          <v-list-item-title v-if="!isCollapsed">Inicio</v-list-item-title>
        </v-list-item>

        <v-list-item
          link
          :to="{ name: 'Estudiantes' }"
          prepend-icon="mdi-account-group"
        >
          <v-list-item-title v-if="!isCollapsed">Estudiantes</v-list-item-title>
        </v-list-item>

        <v-list-item
          link
          :to="{ name: 'Users' }"
          prepend-icon="mdi-account"
        >
          <v-list-item-title v-if="!isCollapsed">Usuarios</v-list-item-title>
        </v-list-item>

        <v-list-item
          link
          :to="{ name: 'Docentes' }"
          prepend-icon="mdi-human-male-board"
        >
          <v-list-item-title v-if="!isCollapsed">Docentes</v-list-item-title>
        </v-list-item>

        <v-list-item
          link
          :to="{ name: 'Grados' }"
          prepend-icon="mdi-account-supervisor"
        >
          <v-list-item-title v-if="!isCollapsed">Grados</v-list-item-title>
        </v-list-item>
          
        <v-list-item
          link
          :to="{ name: 'Niveles' }"
          prepend-icon="mdi-school"
        >
          <v-list-item-title v-if="!isCollapsed">Niveles</v-list-item-title>
        </v-list-item>

        <v-list-item
          link
          :to="{ name: 'Materias' }"
          prepend-icon="mdi-book"
        >
          <v-list-item-title v-if="!isCollapsed">Materias</v-list-item-title>
        </v-list-item>

        <v-list-item
          link
          :to="{ name: 'Plan' }"
          prepend-icon="mdi-finance"
        >
          <v-list-item-title v-if="!isCollapsed">Plan de Estudios</v-list-item-title>
        </v-list-item>
        <v-list-item
          link
          :to="{ name: 'Empresas' }"
          prepend-icon="mdi-office-building-cog"
        >
          <v-list-item-title v-if="!isCollapsed">Empresas</v-list-item-title>
        </v-list-item>
        
        <v-divider class="pb-7"></v-divider>
        
        <v-list-item
          prepend-icon="mdi-logout-variant"
          link
          @click="handleLogout"
        >
          <v-list-item-title v-if="!isCollapsed">Cerrar Sesión</v-list-item-title>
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
        <router-view />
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
