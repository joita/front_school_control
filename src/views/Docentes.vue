<template>
  <v-container class="pa-2">
    <v-card class="rounded-lg" elevation="1" variant="flat">
        <v-card-title class="d-flex justify-space-between align-center">
            <h3 class="text-h6 text-medium-emphasis">Gestión de Docentes</h3>
            <v-btn color="primary" variant="tonal" @click="openDialog()">
            <v-icon start>mdi-plus</v-icon>
                Nuevo Docente
            </v-btn>
        </v-card-title>
    
        <v-data-table
            :headers="headers"
            :items="docentes"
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
                @click="deleteDocente(item)"
            >
                <v-icon start>mdi-delete</v-icon> Eliminar
            </v-btn>
            </template>
        </v-data-table>
    </v-card>

    <!-- Diálogo -->
    <v-dialog v-model="dialog" max-width="600px" persistent transition="dialog-transition">
      <v-card class="rounded-lg elevation-1">
        <v-card-title class="text-h6 text-medium-emphasis px-4 pt-4 pb-2">
          {{ editMode ? "Editar Docente" : "Nuevo Docente" }}
        </v-card-title>
        <v-card-text class="px-4 pt-4 pb-2">
          <v-form ref="formRef" v-model="formValid">
            <v-text-field 
              density="comfortable"
              variant="outlined"
              class="mb-3"
              v-model="form.clave_trabajador" 
              label="Clave de Trabajador" 
              :rules="[rules.required]"
            />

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
            
            <v-text-field 
              density="comfortable"
              variant="outlined"
              class="mb-3"
              v-model="form.rfc" label="RFC" :rules="[rules.required]"/>

              <v-text-field 
              density="comfortable"
              variant="outlined"
              class="mb-3"
              v-model="form.curp" label="CURP" :rules="[rules.required]"/>
            
            <v-text-field 
              density="comfortable"
              variant="outlined"
              class="mb-3"
              v-model="form.nss" label="NSS" :rules="[rules.required]"/>
          </v-form>
          <v-text-field 
              density="comfortable"
              variant="outlined"
              class="mb-3"
              v-model="form.cedula_profesional" label="Cédula Profesional" :rules="[rules.required]"/>
        </v-card-text>
        <v-card-actions>
          <v-btn text @click="dialog = false">Cancelar</v-btn>
          <v-btn 
            color="primary"
            variant="flat"
            :disabled="!formValid" 
            @click="saveDocente">Guardar</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </v-container>
</template>
<script setup>
import { ref, onMounted } from 'vue'
import {
  getDocentes,
  createDocente,
  updateDocente,
  deleteDocente as apiDeleteDocente,
} from '@/services/docentes'
const rules = {
  required: v => !!v || 'Este campo es obligatorio',
  min: l => v => (v && v.length >= l) || `Mínimo ${l} caracteres`,
}
const dialog = ref(false)
const editMode = ref(false)
const formValid = ref(false)
const formRef = ref(null)
const docentes = ref([])
const form = ref({
  id: null,
  clave_trabajador: '',
  primer_nombre: '',
  apellido_paterno: '',
  apellido_materno: '',
  rfc: '',
  curp: '',
  nss: '',
  cedula_profesional: ''
})

const headers = [
  { title: "ID", value: "id" },
  { title: 'Matrícula', value: 'clave_trabajador' },
  { title: 'Nombres', value: 'primer_nombre' },
  { title: 'Apellido Paterno', value: 'apellido_paterno' },
  { title: 'Apellido Materno', value: 'apellido_materno' },
  { title: 'RFC', value: 'rfc' },
  { title: 'CURP', value: 'curp' },
  { title: 'NSS', value: 'nss' },
  { title: 'Cédula Profesional', value: 'cedula_profesional' },
  { title: 'Acciones', value: 'actions', sortable: false },
]

function loadDocentes(){
    getDocentes().then((res) => (docentes.value = res.data))
}

function openDialog(docente = null) {
  if (docente) {
    editMode.value = true
    form.value = { ...docente }
  } else {
    editMode.value = false
    form.value = {
      id: null,
      clave_trabajador: '',
      primer_nombre: '',
      apellido_paterno: '',
      apellido_materno: '',
      rfc: '',
      curp: '',
      nss: '',
      cedula_profesional: ''
    }
  }
  dialog.value = true
}

function resetForm() {
  form.value = {
    id: null,
    clave_trabajador: '',
    primer_nombre: '',
    apellido_paterno: '',
    apellido_materno: '',
    rfc: '',
    curp: '',
    nss: '',
    cedula_profesional: ''
  }
}

async function saveDocente() {
  const valid = await formRef.value.validate()
  if (!valid) return
  const data = {
    id: form.value.id,
    clave_trabajador: form.value.clave_trabajador,
    primer_nombre: form.value.primer_nombre,
    apellido_paterno: form.value.apellido_paterno,
    apellido_materno: form.value.apellido_materno,
    rfc: form.value.rfc,
    curp: form.value.curp,
    nss: form.value.nss,
    cedula_profesional: form.value.cedula_profesional
  }

  const onSuccess = () => {
    dialog.value = false
    resetForm()
    loadDocentes()
  }
  if (editMode.value) {
    updateDocente(data.id, data).then(onSuccess)
  } else {
    createDocente(data).then(onSuccess)
  }
}

function deleteDocente(docente) {
    if (confirm(`¿Eliminar a ${docente.primer_nombre} ${docente.apellido_paterno}?`)) {
        apiDeleteDocente(docente.id).then(loadEstudiantes)
    }
}


onMounted(loadDocentes)
</script>
