<template>
    <div class="h-screen bg-gray-900 flex items-center justify-center p-4">
        <!-- Machine Bezel -->
        <div class="bg-gray-800 p-6 md:p-10 rounded-[2.5rem] shadow-2xl relative w-full sm:w-auto">
            <!-- Screen (Square) -->
            <div
                class="bg-blue-50 aspect-square w-full sm:w-[500px] md:w-[600px] rounded-2xl border-[12px] border-gray-700 shadow-inner flex flex-col overflow-hidden relative">

                <!-- Header area -->
                <div class="bg-orange-500 text-white text-center py-6 shadow-md">
                    <h1 class="text-3xl md:text-4xl font-black uppercase tracking-widest">INHO ATM</h1>
                </div>

                <!-- Form content -->
                <div class="flex-1 flex flex-col justify-center p-8 md:p-12">
                    <h2 class="text-2xl md:text-3xl font-bold mb-8 text-center text-gray-800">Please Authenticate</h2>

                    <p v-if="error" class="text-red-500 mb-6 text-center text-lg font-bold bg-red-100 py-3 rounded">
                        {{ error }}
                    </p>

                    <form @submit.prevent="handleLogin" class="space-y-6">
                        <div>
                            <label class="block text-xl font-bold text-gray-700 mb-2">Email</label>
                            <input id="email" v-model="email" type="email"
                                class="w-full text-2xl p-4 border-2 border-gray-300 rounded-lg focus:border-orange-500 focus:ring-4 focus:ring-orange-200 outline-none transition"
                                placeholder="Enter email" />
                            <span v-if="errors.email" class="text-red-500 text-sm mt-1 block">{{ errors.email }}</span>
                        </div>

                        <div>
                            <label class="block text-xl font-bold text-gray-700 mb-2">Password</label>
                            <input id="password" v-model="password" type="password"
                                class="w-full text-2xl p-4 border-2 border-gray-300 rounded-lg focus:border-orange-500 focus:ring-4 focus:ring-orange-200 outline-none transition"
                                placeholder="Enter password" />
                            <span v-if="errors.password" class="text-red-500 text-sm mt-1 block">{{ errors.password
                                }}</span>
                        </div>

                        <button type="submit"
                            class="w-full bg-green-600 hover:bg-green-500 text-white text-2xl font-bold py-5 rounded-xl shadow-lg transform active:scale-95 transition mt-8"
                            :disabled="loading">
                            <span v-if="loading">Processing...</span>
                            <span v-else>LOGIN TO TERMINAL</span>
                        </button>
                    </form>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth.js'

const router = useRouter()
const authStore = useAuthStore()
const email = ref('')
const password = ref('')
const loading = ref(false)
const error = ref('')
const errors = ref({
    email: '',
    password: '',
})

function validate() {
    errors.value.email = ''
    errors.value.password = ''

    if (!email.value) {
        errors.value.email = 'Email required'
    }
    if (!password.value) {
        errors.value.password = 'Password required'
    }

    return !errors.value.email && !errors.value.password
}

async function handleLogin() {
    if (!validate()) return

    loading.value = true
    error.value = ''

    try {
        await authStore.login({
            email: email.value,
            password: password.value,
        }, '/atm')
    } catch (err) {
        error.value = err.response?.data?.message || err.message || 'Login failed'
    } finally {
        loading.value = false
    }
}
</script>