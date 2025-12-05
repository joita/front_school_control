import { createRouter, createWebHistory } from 'vue-router'
import Login from '../views/Login.vue'
import Dashboard from '../views/dashboard.vue'
import User from '../views/Users.vue'
import Panel from '../views/panel.vue'
import Estudiantes from '../views/Estudiantes.vue'
import Docentes from '../views/Docentes.vue'
import Grados from '../views/Grados.vue'
import Niveles from '../views/Niveles.vue'
import Materias from '../views/Materias.vue'
import Plan from '../views/Plan.vue'
import Empresas from '../views/Empresas.vue'

const routes = [
  //{ path: '/', name: 'Home', component: () => import('../views/Dashboard.vue') },
  { path: '/login', name: 'Login', component: Login },
  { path: '/dashboard', 
    name: 'Dashboard', 
    component: Dashboard, 
    meta: { requiresAuth: true },
    children: [
      { path: '', name: 'DashPanel', component: Panel, meta: { requiresAuth: true } },
      { path: '/panel', name: 'Panel', component: Panel, meta: { requiresAuth: true } },
      { path: '/users', name: 'Users', component: User, meta: { requiresAuth: true } },
      { path: '/estudiantes', name: 'Estudiantes', component: Estudiantes, meta: { requiresAuth: true } },
      { path: '/docentes', name: 'Docentes', component: Docentes, meta: { requiresAuth: true } },
      { path: '/grados', name: 'Grados', component: Grados, meta: { requiresAuth: true } },
      { path: '/niveles', name: 'Niveles', component: Niveles, meta: { requiresAuth: true } },
      { path: '/materias', name: 'Materias', component: Materias, meta: { requiresAuth: true } },
      { path: '/plan', name: 'Plan', component: Plan, meta: { requiresAuth: true } },
      { path: '/empresas', name: 'Empresas', component: Empresas, meta: { requiresAuth: true } },
    ]
  },
  /*
  { path: '/cursos', name: 'Cursos', component: () => import('../views/Cursos.vue') },
  { path: '/grados', name: 'Grados', component: () => import('../views/Grados.vue') },
  { path: '/calificaciones', name: 'Calificaciones', component: () => import('../views/Calificaciones.vue') },
  { path: '/asistencia', name: 'Asistencia', component: () => import('../views/Asistencia.vue') },
  { path: '/horarios', name: 'Horarios', component: () => import('../views/Horarios.vue') },
  { path: '/evaluaciones', name: 'Evaluaciones', component: () => import('../views/Evaluaciones.vue') },*/
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

router.beforeEach((to, from, next) => {
  const token = localStorage.getItem('token')
  if (to.meta.requiresAuth && !token) {
    next('/login')
  } else {
    next()
  }
})


export default router
