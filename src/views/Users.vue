<template>
  <v-container>
    <v-card>
      <v-card-title>
        Usuarios
        <v-spacer />
        <v-btn color="primary" @click="openDialog()">Nuevo Usuario</v-btn>
      </v-card-title>

      <v-data-table
        :headers="headers"
        :items="usuarios"
        item-value="id"
        class="elevation-1"
      >
        <template #item.actions="{ item }">
          <v-btn icon @click="openDialog(item)">
            <v-icon>mdi-pencil</v-icon>
          </v-btn>
          <v-btn icon @click="deleteUsuario(item)">
            <v-icon color="red">mdi-delete</v-icon>
          </v-btn>
        </template>
      </v-data-table>
    </v-card>

    <!-- Diálogo de formulario -->
    <v-dialog v-model="dialog" max-width="500px">
      <v-card>
        <v-card-title>{{ editMode ? 'Editar Usuario' : 'Nuevo Usuario' }}</v-card-title>
        <v-card-text>
          <v-form ref="formRef" v-model="formValid">
            <v-text-field
              v-model="form.name"
              label="Nombre"
              :rules="[rules.required]"
              required
            />
            <v-text-field
              v-model="form.email"
              label="Correo"
              :rules="[rules.required, rules.email]"
              required
            />
            <v-select
              v-model="form.role"
              :items="['admin', 'docente', 'estudiante']"
              label="Rol"
              :rules="[rules.required]"
              required
            />
            <v-text-field
              v-if="!editMode"
              v-model="form.password"
              label="Contraseña"
              type="password"
              :rules="[rules.required, rules.min(6)]"
              required
            />
          </v-form>

        </v-card-text>
        <v-card-actions>
          <v-btn color="blue darken-1" text @click="dialog = false">Cancelar</v-btn>
          <v-btn
            color="blue darken-1"
            text
            :disabled="!formValid"
            @click="saveUsuario()"
          >
            Guardar
          </v-btn>

        </v-card-actions>
      </v-card>
    </v-dialog>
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
  { text: 'ID', value: 'id' },
  { text: 'Nombre', value: 'name' },
  { text: 'Correo', value: 'email' },
  { text: 'Rol', value: 'role' },
  { text: 'Acciones', value: 'actions', sortable: false },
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
