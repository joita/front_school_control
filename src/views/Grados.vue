<template>
    <v-container class="pa-2">
        <v-card class="rounded-lg" elevation="1" variant="flat">   
            <v-card-title class="d-flex justify-space-between align-center">
                <h3 class="text-h6 text-medium-emphasis">
                    Gestión de Grados
                </h3>
                <v-btn color="primary" variant="tonal" @click="openDialog()">
                    <v-icon start>mdi-plus</v-icon>
                    Nuevo Grado
                </v-btn>
            </v-card-title>
            <v-data-table
                :headers="headers"
                :items="grados"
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
                        @click="deleteGrado(item)"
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
          {{ editMode ? "Editar Grado" : "Nuevo Grado" }}
        </v-card-title>
        <v-card-text class="px-4 pt-4 pb-2">
          <v-form ref="formRef" v-model="formValid">
            <v-text-field 
              density="comfortable"
              variant="outlined"
              class="mb-3"
              v-model="form.nombre" 
              label="Nombre" 
              :rules="[rules.required]"
            />
            <v-text-field 
              density="comfortable"
              variant="outlined"
              class="mb-3"
              v-model="form.descripcion" label="Descripción" :rules="[rules.required]"/>
            <v-text-field
              density="comfortable"
              variant="outlined"
              class="mb-3"
              v-model="form.orden" label="Orden" :rules="[rules.required]"/>
              <v-combobox
              density="comfortable"
              variant="outlined"
              class="mb-3"
              :items="nivelesEducativos"
              item-value="value"
              item-title="text"
              v-model="form.nivel_educativo" label="Nivel Educativo" :rules="[rules.required]">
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
import { ref, onMounted } from 'vue'
import { 
    getGrados, 
    createGrado, 
    updateGrado, 
    deleteGrado as apiDeleteGrado 
} from '@/services/grados'
import {
    getNiveles
} from "@/services/niveles"

const rules = {
  required: v => !!v || 'Este campo es obligatorio',
  min: l => v => (v && v.length >= l) || `Mínimo ${l} caracteres`,
}

const dialog = ref(false)
const editMode = ref(false)
const formValid = ref(false)
const formRef = ref(null)
const grados = ref([])
const form = ref({
  id: null,
  nombre: '',
  descripcion: '',
  orden: '',
  nivel_educativo: ''
})
const nivelesEducativos = ref([])

const headers = [
  { title: 'ID', value: 'id' },
  { title: 'Nombre', value: 'nombre' },
  { title: 'Descripción', value: 'descripcion' },
  { title: 'Orden', value: 'orden' },
  { title: 'Nivel Educativo', value: 'nivel_educativo_id' },
  { title: 'Acciones', value: 'actions', sortable: false },
]

function loadGrados(){
    getGrados().then((res) => (grados.value = res.data))
}

function loadNivelesEducativos() {
    getNiveles().then((res) => {
        nivelesEducativos.value = res.data.map(nivel => ({ text: nivel.nombre, value: nivel.id }))
    })
}

function openDialog(grado = null) {
    dialog.value = true
    if (grado) {
        editMode.value = true
        form.value = { ...grado }
    } else {
        editMode.value = false
        form.value = {
            id: null,
            nombre: '',
            descripcion: '',
            orden: '',
            nivel_educativo: ''
        }
        resetForm()
    }
}

function resetForm() {
    form.value = {
        id: null,
        nombre: '',
        descripcion: '',
        orden: '',
        nivel_educativo: ''
    }
    if (formRef.value) {
        formRef.value.resetValidation()
    }
}


async function saveEstudiante() {
    const valid = await formRef.value.validate()
    if (!valid) return
    const data = { 
        id: form.value.id,
        nombre: form.value.nombre,
        descripcion: form.value.descripcion,
        orden: form.value.orden,
        nivel_educativo_id: form.value.nivel_educativo.value
    }
    const onSuccess = () => {
        dialog.value = false
        resetForm()
        loadGrados()
    }
    if (editMode.value) {
        updateGrado(data.id, data).then(onSuccess)
    } else {
        createGrado(data).then(onSuccess)
    }
}

function deleteGrado(grado) {
    if (confirm(`¿Eliminar el grado ${grado.nombre}?`)) {
        apiDeleteGrado(grado.id).then(loadGrados)
    }
}


onMounted(() => {
    loadGrados()
    loadNivelesEducativos()
})
</script>
