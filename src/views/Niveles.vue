<template>
    <v-container class="pa-2">
        <v-card class="rounded-lg" elevation="1" variant="flat">
            <v-card-title class="d-flex justify-space-between align-center"> 
                <h3 class="text-h6 text-medium-emphasis">
                    Niveles Educativos
                </h3>
                <v-btn color="primary" variant="tonal" @click="openDialog()">
                    <v-icon start>mdi-plus</v-icon>
                    Nuevo Nivel
                </v-btn>
            </v-card-title>
            
            <v-data-table
                :headers="headers"
                :items="niveles"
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
                        @click="deleteNivel(item)"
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
          {{ editMode ? "Editar Nivel" : "Nuevo Nivel" }}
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
    getNiveles, 
    createNivel, 
    updateNivel, 
    deleteNivel as apiDeleteNivel 
} from '@/services/niveles'

const rules = {
    required: value => !!value || 'Este campo es obligatorio.',
}

const formRef = ref(null)
const dialog = ref(false)
const editMode = ref(false)
const formValid = ref(false)
const niveles = ref([])
const form = ref({
    id: null,
    nombre: '',
    descripcion: ''
})

const headers = [
    { title: 'ID', value: 'id' },
    { title: 'Nombre', value: 'nombre' },
    { title: 'Descripción', value: 'descripcion' },
    { title: 'Acciones', value: 'actions', sortable: false },
]

function loadNiveles(){
    getNiveles().then((res) => (niveles.value = res.data))
}

function openDialog(nivel = null) {
    dialog.value = true
    if (nivel) {
        editMode.value = true
        form.value = { ...nivel }
    } else {
        editMode.value = false
        form.value = {
            id: null,
            nombre: '',
            descripcion: ''
        }
        resetForm()
    }
}

function resetForm() {
    form.value = {
        id: null,
        nombre: '',
        descripcion: ''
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
        descripcion: form.value.descripcion
    }
    const onSuccess = () => {
        dialog.value = false
        resetForm()
        loadNiveles()
    }
    if (editMode.value) {
        updateNivel(data.id, data).then(onSuccess)
    } else {
        createNivel(data).then(onSuccess)
    }
}

function deleteNivel(nivel) {
    if (confirm(`¿Estás seguro de que deseas eliminar el nivel "${nivel.nombre}"?`)) {
        apiDeleteNivel(nivel.id).then(() => {
            loadNiveles()
        })
    }
}


onMounted(loadNiveles)
</script>
