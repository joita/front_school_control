<template>
  <v-container class="pa-2">
    <v-card class="rounded-lg" elevation="1" variant="flat">
      <v-card-title class="d-flex justify-space-between align-center">
        <h3 class="text-h6 text-medium-emphasis">Gestión de Estudiantes</h3>
        <v-btn color="primary" variant="tonal" @click="openDialog()">
          <v-icon start>mdi-plus</v-icon>
            Nuevo Estudiante
        </v-btn>
      </v-card-title>

      <v-data-table
        :headers="headers"
        :items="estudiantes"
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
            <v-icon>mdi-pencil</v-icon> Editar
          </v-btn>
          <v-btn  
            size="small"
            variant="outlined"
            color="error"
            @click="deleteEstudiante(item)"
          >
            <v-icon color="red">mdi-delete</v-icon> Eliminar
          </v-btn>
        </template>
      </v-data-table>
    </v-card>

    <!-- Diálogo -->
    <v-dialog v-model="dialog" max-width="600px" persistent transition="dialog-transition">
      <v-card class="rounded-lg elevation-1">
        <v-card-title class="text-h6 text-medium-emphasis px-4 pt-4 pb-2">
          {{ editMode ? "Editar Estudiante" : "Nuevo Estudiante" }}
        </v-card-title>
        <v-card-text class="px-4 pt-4 pb-2">
          <v-form ref="formRef" v-model="formValid">
            <v-text-field 
              density="comfortable"
              variant="outlined"
              class="mb-3"
              v-model="form.matricula" 
              label="Matricula" 
              :rules="[rules.required]"
            />
            <v-text-field 
              density="comfortable"
              variant="outlined"
              class="mb-3"
              v-model="form.curp" label="CURP" :rules="[rules.required]"/>
            <v-text-field
              density="comfortable"
              variant="outlined"
              class="mb-3"
              v-model="form.primer_nombre" label="Nombres" :rules="[rules.required]"/>
            <v-text-field 
              density="comfortable"
              variant="outlined"
              class="mb-3"
              v-model="form.apellido_paterno" label="Apellido Paterno" :rules="[rules.required]"/>
            <v-text-field 
              density="comfortable"
              variant="outlined"
              class="mb-3"
              v-model="form.apellido_materno" label="Apellido Materno" :rules="[rules.required]"/>            
            <v-combobox
              density="comfortable"
              variant="outlined"
              class="mb-3"
              item-value="value"
              item-title="text"
              v-model="form.grado_id" label="Grado" :rules="[rules.required]"
              :items="grados"
              >
              </v-combobox>
          </v-form>
        </v-card-text>
        <v-card-actions>
          <v-btn text @click="dialog = false">Cancelar</v-btn>
          <v-btn 
            color="primary"
            variant="flat"
            :disabled="!formValid" 
            @click="saveEstudiante">Guardar</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </v-container>
</template>

<script setup>
import { ref, onMounted } from "vue"
import {
  getEstudiantes,
  createEstudiante,
  updateEstudiante,
  deleteEstudiante as apiDeleteEstudiante,
} from "@/services/estudiantes"
import {
  getGrados,
} from "@/services/grados"
const rules = {
  required: v => !!v || 'Este campo es obligatorio',
  min: l => v => (v && v.length >= l) || `Mínimo ${l} caracteres`,
}
const formRef = ref(null)
const formValid = ref(false)
const estudiantes = ref([])
const dialog = ref(false)
const editMode = ref(false)
const form = ref({
  id: null,
  matricula: '', 
  curp: '', 
  nombres: '',
  apellido_paterno: '', 
  apellido_materno: '', 
  grado_id: ''
})
const grados = ref([])

const headers = [
  { title: "ID", key: "id" },
  { title: "Nombre", value: "primer_nombre" },
  { title: "Matricula", value: "matricula" },
  { title: "CURP", value: "curp" },
  { title: "Apellido Paterno", value: "apellido_paterno" },
  { title: "Apellido Materno", value: "apellido_materno" },
  { title: "Grado", value: "grado_id" },
  { title: "Acciones", value: "actions", sortable: false },
]

function loadEstudiantes() {
  getEstudiantes().then((res) => (estudiantes.value = res.data))
}

function loadGrados() {
  getGrados().then((res) => {
    grados.value = res.data.map(grado => ({ text: grado.nombre, value: grado.id }))
  })
  console.log(grados.value)
}

function openDialog(estudiante = null) {
  dialog.value = true
  if (estudiante) {
    editMode.value = true
    form.value = { ...estudiante }
  } else {
    editMode.value = false
    form.value = { matricula: '', curp: '', primer_nombre: '', apellido_paterno: '', apellido_materno: '', grado_id: '' }
  }
}

function resetForm() {
  form.value = { 
    id: null, matricula: '', curp: '', primer_nombre: '', 
    apellido_paterno: '', apellido_materno: '', grado_id: '' 
  }
}

async function saveEstudiante() {
  const valid = await formRef.value.validate()
  if (!valid) return
  const data = { 
    id: form.value.id,
    matricula: form.value.matricula,
    curp: form.value.curp,
    primer_nombre: form.value.primer_nombre,
    apellido_paterno: form.value.apellido_paterno,
    apellido_materno: form.value.apellido_materno,
    grado_id: form.value.grado_id.value
  }

  const onSuccess = () => {
    dialog.value = false
    resetForm()
    loadEstudiantes()
  }

  if (editMode.value) {
    updateEstudiante(data.id, data).then(onSuccess)
  } else {
    createEstudiante(data).then(onSuccess)
  }
}

function deleteEstudiante(estudiante) {
  if (confirm(`¿Eliminar a ${estudiante.nombre} ${estudiante.apellido}?`)) {
    apiDeleteEstudiante(estudiante.id).then(loadEstudiantes)
  }
}

onMounted(() => {
  loadEstudiantes() 
  loadGrados()
})
</script>
