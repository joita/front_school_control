<template>
    <v-container class="pa-2">
        <v-card class="rounded-lg" elevation="1" variant="flat">
            <v-card-title class="d-flex justify-space-between align-center">
                <h3 class="text-h6 text-medium-emphasis">
                    Gestión de Plan de Estudios
                </h3>
                <v-btn color="primary" variant="tonal" @click="openDialog()">
                    <v-icon start>mdi-plus</v-icon>
                    Nuevo Plan
                </v-btn>
            </v-card-title>
            <v-data-table
                :headers="headers"
                :items="planes"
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
                        @click="deletePlan(item)"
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
            {{ editMode ? "Editar Plan" : "Nuevo Plan" }}
            </v-card-title>
            <v-card-text class="px-4 pt-4 pb-2">
            <v-form ref="formRef" v-model="formValid">
                <v-text-field 
                density="comfortable"
                variant="outlined"
                class="mb-3"
                v-model="form.clave" 
                label="Clave" 
                :rules="[rules.required]"
                />
                <v-text-field 
                density="comfortable"
                variant="outlined"
                class="mb-3"
                v-model="form.nombre" label="Nombre del Plan" :rules="[rules.required]"/>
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
                @click="savePlan">Guardar</v-btn>
            </v-card-actions>
        </v-card>
        </v-dialog>
    </v-container>
</template>
<script setup>  
import { ref, onMounted } from 'vue'
import {
    getPlanes,
    createPlan,
    updatePlan,
    deletePlan as apiDeletePlan
} from "@/services/plan"

const rules = {
    required: v => !!v || 'Este campo es obligatorio.',
}
const formRef = ref(null)
const dialog = ref(false)
const formValid = ref(false)
const editMode = ref(false)
const planes = ref([])
const form = ref({
    id: null,
    clave: '',
    nombre: '',
    descripcion: ''
})
const headers = [
    { title: 'ID', value: 'id' },
    { title: 'Clave', value: 'clave' },
    { title: 'Nombre', value: 'nombre' },
    { title: 'Descripción', value: 'descripcion' },
    { title: 'Acciones', value: 'actions', sortable: false },
]

function loadPlanes() {
    getPlanes().then((res) => (planes.value = res.data))
}

function openDialog(plan = null) {
    if (plan) {
        editMode.value = true
        form.value = { ...plan }
    } else {
        editMode.value = false
        form.value = {
            id: null,
            clave: '',
            nombre: '',
            descripcion: ''
        }
    }
    dialog.value = true
}

function resetForm() {
    form.value = {
        id: null,
        clave: '',
        nombre: '',
        descripcion: ''
    }
    formValid.value = false
    if (formRef.value) {
        formRef.value.resetValidation()
    }
}

async function savePlan() {
    const valid = await formRef.value.validate()
    if (!valid) return
    const data = {
        id: form.value.id,
        clave: form.value.clave,
        nombre: form.value.nombre,
        descripcion: form.value.descripcion
    }
    if (editMode.value) {
        await updatePlan(data.id, data)
    } else {
        await createPlan(data)
    }
    dialog.value = false
    loadPlanes()
    resetForm()
}

function deletePlan(plan) {
    if (confirm(`¿Estás seguro de que deseas eliminar el plan "${plan.nombre}"?`)) {
        apiDeletePlan(plan.id).then(() => {
            loadPlanes()
        })
    }
}

onMounted(loadPlanes)
</script>
