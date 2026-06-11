import { createRouter, createWebHistory } from 'vue-router'
import LoginView from '../views/LoginView.vue'
import AccountView from '../views/AccountView.vue'
import { TOKEN_KEY } from '../constants/auth.ts'

const routes = [

    {
        path: '/',
        redirect: '/login',
    },
    {
        path: '/login',
        name: 'Login',
        component: LoginView,
        meta: { guestOnly: true },
    },
    {
        path: '/accounts',
        name: 'Accounts',
        component: AccountView,
        meta: { requiresAuth: true }
    },
    {
        path: "/:pathMatch(.*)*",
        redirect: "/",
    },
]


const router = createRouter({
    history: createWebHistory(),
    routes,
})

const isLoggedIn = () => {
    return !!localStorage.getItem(TOKEN_KEY)
}

router.beforeEach((to) => {
    if (to.meta.requiresAuth && !isLoggedIn()) {
        return { path: '/login' }
    }

    if (to.meta.guestOnly && isLoggedIn()) {
        return { path: "/accounts" };
    }
})


export default router