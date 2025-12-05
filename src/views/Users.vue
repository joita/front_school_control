<template>
  <v-container class="pa-2">
    <v-card class="rounded-lg" elevation="1" variant="flat">
      <v-card-title class="d-flex justify-space-between align-center">
        <h3 class="text-h6 text-medium-emphasis">Gestión de Usuarios</h3>
        <v-btn color="primary" variant="tonal" @click="openDialog()">
          <v-icon start>mdi-plus</v-icon>
            Nuevo Usuario
        </v-btn>
      </v-card-title>

      <v-data-table
        :headers="headers"
        :items="usuarios"
        item-value="id"
        class="elevation-0"
        density="comfortable"
        :items-per-page="5"
        :page.sync="page"
        :items-per-page-options="[5, 10, 25]"
        show-current-page
      >
        <template #item.actions="{ item }">
          <v-btn
            size="small"
            variant="outlined"
            color="primary"
            class="me-2"
            @click="openDialog(item)"
          >
            <v-icon start>mdi-pencil</v-icon> Editar
          </v-btn>
          <v-btn
            size="small"
            variant="outlined"
            color="error"
            @click="deleteUsuario(item)"
          >
            <v-icon start>mdi-delete</v-icon> Eliminar
          </v-btn>
        </template>
      </v-data-table>

    </v-card>

    <!-- Diálogo -->
    <v-dialog v-model="dialog" max-width="500px" persistent transition="dialog-transition">
      <v-card class="rounded-lg elevation-1">
        <!-- Título -->
        <v-card-title class="text-h6 text-medium-emphasis px-4 pt-4 pb-2">
          {{ editMode ? 'Editar Usuario' : 'Nuevo Usuario' }}
        </v-card-title>
        <v-divider />

        <!-- Formulario -->
        <v-card-text class="px-4 pt-4 pb-2">
          <v-form ref="formRef" v-model="formValid">
            <v-text-field
              v-model="form.name"
              label="Nombre"
              density="comfortable"
              variant="outlined"
              class="mb-3"
              :rules="[rules.required]"
            />
            <v-text-field
              v-model="form.email"
              label="Correo"
              density="comfortable"
              variant="outlined"
              class="mb-3"
              :rules="[rules.required, rules.email]"
            />
            <v-select
              v-model="form.role"
              :items="['admin', 'docente', 'estudiante']"
              label="Rol"
              density="comfortable"
              variant="outlined"
              class="mb-3"
              :rules="[rules.required]"
            />
            <v-text-field
              v-if="!editMode"
              v-model="form.password"
              label="Contraseña"
              type="password"
              density="comfortable"
              variant="outlined"
              class="mb-1"
              :rules="[rules.required, rules.min(6)]"
            />
          </v-form>
        </v-card-text>

        <!-- Acciones -->
        <v-card-actions class="px-4 pb-4 justify-end">
          <v-btn variant="text" color="secondary" @click="dialog = false">
            Cancelar
          </v-btn>
          <v-btn
            color="primary"
            variant="flat"
            :disabled="!formValid"
            @click="saveUsuario()"
          >
            Guardar
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
    <!-- Fin del diálogo -->
  </v-container>
</template>


<script setup>
import { ref, onMounted } from 'vue'
import {
  getUsers,
  createUser,
  updateUser,
  deleteUser,
} from '@/services/users'
const rules = {
  required: v => !!v || 'Este campo es obligatorio',
  email: v => /.+@.+\..+/.test(v) || 'Debe ser un correo válido',
  min: l => v => (v && v.length >= l) || `Mínimo ${l} caracteres`,
}
const formRef = ref(null)
const formValid = ref(false)
const usuarios = ref([])
const dialog = ref(false)
const editMode = ref(false)
const form = ref({
  id: null,
  name: '',
  email: '',
  role: '',
  password: ''
})

const headers = [
  { title: 'ID', value: 'id' },
  { title: 'Nombre', value: 'name' },
  { title: 'Correo', value: 'email' },
  { title: 'Rol', value: 'role' },
  { title: 'Acciones', value: 'actions', sortable: false },
]

function loadUsuarios() {
  getUsers().then(res => usuarios.value = res.data)
}

function openDialog(usuario = null) {
  dialog.value = true
  if (usuario) {
    editMode.value = true
    form.value = { ...usuario }
  } else {
    editMode.value = false
    form.value = { name: '', email: '', role: '', password: '' }
  }
}

function resetForm() {
  form.value = {
    id: null,
    name: '',
    email: '',
    role: '',
    password: ''
  }
}


async function saveUsuario() {
  const valid = await formRef.value.validate()
  if (!valid) return

  const data = {
    name: form.value.name,
    email: form.value.email,
    role: form.value.role
  }

  if (!editMode.value) {
    data.password = form.value.password
  }

  const onSuccess = () => {
    dialog.value = false
    resetForm()
    loadUsuarios()
  }

  if (editMode.value) {
    updateUser(form.value.id, data).then(onSuccess)
  } else {
    createUser(data).then(onSuccess)
  }
}




function deleteUsuario(usuario) {
  if (confirm(`¿Eliminar a ${usuario.name}?`)) {
    deleteUser(usuario.id).then(loadUsuarios)
  }
}

onMounted(loadUsuarios)
</script>
