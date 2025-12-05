<template>
    <v-container class="pa-2">
        <v-card class="rounded-lg" elevation="1" variant="flat">
            <v-card-title class="d-flex justify-space-between align-center">
               <h3 class="text-h6 text-medium-emphasis">
                    Gestión de Empresas
               </h3>
                <v-btn color="primary" variant="tonal" @click="openDialog()">
                <v-icon start>mdi-plus</v-icon>
                    Nueva Empresa
                </v-btn>
            </v-card-title>
            <v-data-table
                :headers="headers"
                :items="empresas"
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
                        @click="deleteEmpresa(item)"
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
            {{ editMode ? "Editar Empresa" : "Nueva Empresa" }}
            </v-card-title>
            <v-card-text class="px-4 pt-4 pb-2">
            <v-form ref="formRef" v-model="formValid">
                <v-text-field 
                density="comfortable"
                variant="outlined"
                class="mb-3"
                v-model="form.rfc" 
                label="RFC" 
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
                v-model="form.razon_social" label="Razón Socual" :rules="[rules.required]"/>
                
            </v-form>
            </v-card-text>
            <v-card-actions>
            <v-btn text @click="dialog = false">Cancelar</v-btn>
            <v-btn 
                color="primary"
                variant="flat"
                :disabled="!formValid" 
                @click="saveEmpresa">Guardar</v-btn>
            </v-card-actions>
        </v-card>
        </v-dialog>
    </v-container>
</template>
<script setup>  
import { ref, onMounted } from 'vue'
import {
    getEmpresas,
    createEmpresa,
    updateEmpresa,
    deleteEmpresa as apiDeleteEmpresa
} from '@/services/empresas'

const rules = {
    required: v => !!v || 'Este campo es obligatorio.',
}
const empresas = ref([])
const dialog = ref(false)
const editMode = ref(false)
const formRef = ref(null)
const formValid = ref(false)
const form = ref({
    rfc: '',
    nombre: '',
    razon_social: ''
})

const headers = [
    { title: 'ID', value: 'id' },
    { title: 'RFC', value: 'rfc' },
    { title: 'Nombre', value: 'nombre' },
    { title: 'Razón Social', value: 'razon_social' },
    { title: 'Acciones', value: 'actions', sortable: false },
]

function loadEmpresas(){
    getEmpresas().then((res)=> (empresas.value =  res.data))
}

function openDialog(empresa = null){
    if(empresa){
        editMode.value = true
        form.value = { ...empresa }
    } else {
        editMode.value = false
        form.value = {
            rfc: '',
            nombre: '',
            razon_social: ''
        }
    }
    dialog.value = true
}

function resetForm(){
    form.value = {
        rfc: '',
        nombre: '',
        razon_social: ''
    }
}

async function saveEmpresa(){
    if(editMode.value){
        await updateEmpresa(form.value.id, form.value)
    } else {
        await createEmpresa(form.value)
    }
    dialog.value = false
    resetForm()
    loadEmpresas()
}

function deleteEmpresa(empresa){
    if(confirm(`¿Está seguro de eliminar la empresa ${empresa.nombre}?`)){
        apiDeleteEmpresa(empresa.id).then(()=>{
            loadEmpresas()
        })
    }
}

onMounted(loadEmpresas)
</script>
