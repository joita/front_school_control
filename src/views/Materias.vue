<template>
    <v-container class="pa-2">
        <v-card class="rounded-lg" elevation="1" variant="flat">
            <v-card-title class="d-flex justify-space-between align-center"> 
                <h3 class="text-h6 text-medium-emphasis">
                    Gestión de Materias
                </h3>
                <v-btn color="primary" variant="tonal" @click="openDialog()">
                    <v-icon start>mdi-plus</v-icon>
                    Nueva Materia
                </v-btn>
            </v-card-title>
            <v-data-table
                :headers="headers"
                :items="materias"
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
                    @click="deleteMateria(item)"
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
            {{ editMode ? "Editar Materia" : "Nueva Materia" }}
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
                v-model="form.nombre" label="Nombre" :rules="[rules.required]"/>
                <v-text-field
                density="comfortable"
                variant="outlined"
                class="mb-3"
                v-model="form.descripcion" label="Descripción" :rules="[rules.required]"/>
                <v-text-field 
                density="comfortable"
                variant="outlined"
                class="mb-3"
                v-model="form.tipo" label="Tipo" :rules="[rules.required]"/>
                <v-text-field 
                density="comfortable"
                variant="outlined"
                class="mb-3"
                v-model="form.creditos" label="Créditos" :rules="[rules.required]"/>            
                <v-text-field 
                density="comfortable"
                variant="outlined"
                class="mb-3"
                v-model="form.semestre" label="Semestre" :rules="[rules.required]"/>
                <v-combobox
                :items="planes"
                item-value="value"
                item-title="text"
                density="comfortable"
                variant="outlined"
                class="mb-3"
                v-model="form.plan_estudios_id" label="Plan de Estudios" :rules="[rules.required]">
                </v-combobox>
            </v-form>
            </v-card-text>
            <v-card-actions>
            <v-btn text @click="dialog = false">Cancelar</v-btn>
            <v-btn 
                color="primary"
                variant="flat"
                :disabled="!formValid" 
                @click="saveMateria">Guardar</v-btn>
            </v-card-actions>
        </v-card>
        </v-dialog>
    </v-container>
</template>
<script setup>
import { ref, onMounted } from "vue"
import {
    getMaterias,
    createMateria,
    updateMateria,
    deleteMateria as apiDeleteMateria
} from "@/services/materias"

import {
    getPlanes
} from "@/services/plan"

const rules = {
    required: v=> !!v || 'Este campo es obligatorio'
}

const formRef = ref(null)
const formValid = ref(false)
const materias = ref([])
const dialog = ref(false)
const editMode = ref(false)
const form = ref({
    id: null,
    clave: '',
    nombre: '',
    descripcion: '',
    tipo: '',
    creditos: '',
    semestre: '',
    plan_estudios_id: ''
})
const planes = ref([])

const headers = [
    { title: 'ID', value: 'id' },
    { title: 'Clave', value: 'clave' },
    { title: 'Nombre', value: 'nombre' },
    { title: 'Descripción', value: 'descripcion' },
    { title: 'Tipo', value: 'tipo' },
    { title: 'Créditos', value: 'creditos' },
    { title: 'Semestre', value: 'semestre' },
    { title: 'Plan de Estudios', value: 'plan_estudios_id' },
    { title: 'Acciones', value: 'actions', sortable: false },
]

function loadMaterias(){
    getMaterias().then(res => {
        materias.value =  res.data
    })
}
function loadPlanes() {
    getPlanes().then(res => {
        planes.value = res.data.map(plan => ({ text: plan.nombre, value: plan.id }))
    })
}

function openDialog(materia = null) {
    if (materia) {
        editMode.value = true
        form.value = { ...materia }
    } else {
        editMode.value = false
        form.value = {
            id: null,
            clave: '',
            nombre: '',
            descripcion: '',
            tipo: '',
            creditos: '',
            semestre: '',
            plan_estudios_id: ''
        }
    }
    dialog.value = true
}

function resetForm() {
    form.value = {
        id: null,
        clave: '',
        nombre: '',
        descripcion: '',
        tipo: '',
        creditos: '',
        semestre: '',
        plan_estudios_id: ''
    }
    if (formRef.value) {
        formRef.value.resetValidation()
    }
}

function saveMateria() {
    formRef.value.validate().then((valid) => {
        if (!valid) return
        const data = { 
            id: form.value.id,
            clave: form.value.clave,
            nombre: form.value.nombre,
            descripcion: form.value.descripcion,
            tipo: form.value.tipo,
            creditos: form.value.creditos,
            semestre: form.value.semestre,
            plan_estudios_id: form.value.plan_estudios_id.value
        }
        const onSuccess = () => {
            dialog.value = false
            loadMaterias()
        }
        if (editMode.value) {
            updateMateria(data.id, data).then(onSuccess)
        } else {
            createMateria(data).then(onSuccess)
        }
    });

    function deleteMateria(materia) {
        if (confirm(`¿Eliminar la materia ${materia.nombre}?`)) {
            apiDeleteMateria(materia.id).then(loadMaterias)
        }
    }

}


onMounted(()=>{
    loadMaterias()
    loadPlanes()
})
</script>
