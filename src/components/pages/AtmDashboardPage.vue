<template>
    <div class="h-screen bg-gray-900 flex items-center justify-center p-4">
        <!-- Machine Bezel -->
        <div class="bg-gray-800 p-6 md:p-10 rounded-[2.5rem] shadow-2xl relative w-full sm:w-auto">

            <!-- Screen (Square) -->
            <div
                class="bg-blue-50 aspect-square w-full sm:w-[500px] md:w-[600px] rounded-2xl border-[12px] border-gray-700 shadow-inner flex flex-col overflow-hidden relative">

                <!-- Header area -->
                <div class="bg-orange-500 text-white text-center py-4 shadow-md flex justify-between px-6 items-center">
                    <button v-if="step > 1 && step < 4" @click="step--"
                        class="bg-white text-orange-500 hover:bg-gray-100 px-4 py-2 rounded font-bold text-sm shadow">
                        BACK
                    </button>
                    <div v-else class="w-16"></div> <!-- spacer -->

                    <h1 class="text-2xl font-black tracking-widest uppercase">INHO ATM</h1>

                    <button @click="logout"
                        class="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded font-bold text-sm shadow">
                        EXIT
                    </button>
                </div>

                <div v-if="loading" class="flex-1 flex flex-col justify-center items-center py-6">
                    <svg class="animate-spin h-16 w-16 text-orange-500 mb-4" xmlns="http://www.w3.org/2000/svg"
                        fill="none" viewBox="0 0 24 24">
                        <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4">
                        </circle>
                        <path class="opacity-75" fill="currentColor"
                            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z">
                        </path>
                    </svg>
                    <span class="text-2xl font-bold text-gray-600">Loading your accounts...</span>
                </div>

                <div v-else-if="error" class="flex-1 flex items-center justify-center p-8">
                    <div
                        class="text-red-600 bg-red-100 p-6 rounded-xl text-center text-xl font-bold w-full border-2 border-red-300">
                        {{ error }}
                    </div>
                </div>

                <div v-else class="flex-1 flex flex-col p-6 overflow-y-auto">

                    <!-- STEP 1: Select Account -->
                    <div v-if="step === 1" class="h-full flex flex-col">
                        <h2 class="text-xl font-black text-gray-800 mb-6 uppercase tracking-wide text-center">Select
                            Account</h2>
                        <div class="grid grid-cols-1 gap-4 overflow-y-auto pr-2">
                            <button v-for="account in accounts" :key="account.id" @click="selectAccount(account)"
                                class="text-left px-5 py-6 rounded-xl border-4 transition-all duration-150 flex justify-between items-center border-gray-300 bg-white hover:border-orange-300 hover:shadow-lg active:scale-95">
                                <div>
                                    <div class="text-xl font-bold text-gray-800">{{ account.iban }}</div>
                                    <div class="text-sm font-semibold text-gray-500 uppercase">{{ account.accountType }}
                                    </div>
                                </div>
                                <div class="text-2xl font-black text-gray-800">
                                    €{{ formatBalance(account.balance) }}
                                </div>
                            </button>
                        </div>
                    </div>

                    <!-- STEP 2: Choose Action -->
                    <div v-if="step === 2" class="h-full flex flex-col justify-center">
                        <h2 class="text-2xl font-black text-gray-800 mb-8 uppercase tracking-wide text-center">Select
                            Transaction</h2>
                        <div class="flex flex-col gap-6">
                            <button @click="selectAction('WITHDRAW')"
                                class="w-full bg-blue-600 hover:bg-blue-700 text-white text-3xl font-black rounded-xl shadow-lg active:scale-95 transition py-8 tracking-widest">
                                CASH WITHDRAWAL
                            </button>
                            <button @click="selectAction('DEPOSIT')"
                                class="w-full bg-green-600 hover:bg-green-700 text-white text-3xl font-black rounded-xl shadow-lg active:scale-95 transition py-8 tracking-widest">
                                CASH DEPOSIT
                            </button>
                        </div>
                    </div>

                    <!-- STEP 3: Enter Amount -->
                    <div v-if="step === 3" class="h-full flex flex-col">
                        <h2 class="text-xl font-black text-gray-800 mb-4 uppercase tracking-wide text-center">
                            Enter Amount to {{ actionType }}
                        </h2>

                        <div v-if="actionError"
                            class="bg-red-100 border-2 border-red-400 text-red-700 p-3 rounded-xl mb-4 text-center font-bold shadow-sm">
                            {{ actionError }}
                        </div>

                        <!-- Amount Display -->
                        <div class="mx-auto mb-4 w-full max-w-sm">
                            <div class="bg-white border-4 border-gray-300 rounded-xl p-4 text-right shadow-inner">
                                <span class="text-gray-400 font-bold text-xl mr-2">€</span>
                                <span class="text-4xl font-black font-mono tracking-wider text-gray-800">
                                    {{ amount || '0.00' }}
                                </span>
                            </div>
                        </div>

                        <!-- Numpad & Proceed -->
                        <div class="flex-1 flex gap-4 pb-2">
                            <!-- Numpad -->
                            <div class="grid grid-cols-3 gap-2 w-2/3">
                                <button v-for="n in [1, 2, 3, 4, 5, 6, 7, 8, 9]" :key="n" @click="appendNumber(n)"
                                    class="bg-gray-200 hover:bg-gray-300 text-2xl font-black rounded-lg shadow active:scale-95 transition">
                                    {{ n }}
                                </button>
                                <button @click="amount = amount.slice(0, -1)"
                                    class="bg-red-200 hover:bg-red-300 text-red-800 text-xl font-bold rounded-lg shadow active:scale-95 transition">
                                    DEL
                                </button>
                                <button @click="appendNumber(0)"
                                    class="bg-gray-200 hover:bg-gray-300 text-2xl font-black rounded-lg shadow active:scale-95 transition">
                                    0
                                </button>
                                <button @click="appendNumber('.')"
                                    class="bg-gray-200 hover:bg-gray-300 text-3xl font-black rounded-lg shadow active:scale-95 transition">
                                    .
                                </button>
                            </div>

                            <!-- Proceed Button -->
                            <div class="flex w-1/3">
                                <button @click="processTransaction"
                                    class="w-full bg-green-500 hover:bg-green-600 disabled:opacity-50 disabled:active:scale-100 text-white text-2xl font-black rounded-xl shadow-lg active:scale-95 transition uppercase tracking-widest flex items-center justify-center"
                                    :disabled="isProcessing || !amount || amount === '0'">
                                    <span v-if="isProcessing">...</span>
                                    <span v-else>PROCEED</span>
                                </button>
                            </div>
                        </div>
                    </div>

                    <!-- STEP 4: Confirmation -->
                    <div v-if="step === 4" class="h-full flex flex-col justify-center items-center">

                        <div v-if="actionSuccess"
                            class="bg-green-100 border-4 border-green-500 text-green-800 p-8 rounded-2xl mb-8 text-center shadow-md w-full">
                            <svg xmlns="http://www.w3.org/2000/svg" class="h-20 w-20 mx-auto text-green-600 mb-4"
                                fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            <h2 class="text-3xl font-black uppercase mb-2">Success</h2>
                            <p class="text-xl font-bold">{{ actionSuccess }}</p>
                            <p class="mt-4 text-gray-600 font-semibold">New Balance: €{{
                                formatBalance(selectedAccount.balance) }}</p>
                        </div>

                        <div class="flex flex-col gap-4 w-full px-8">
                            <button @click="resetTransaction"
                                class="w-full bg-blue-600 hover:bg-blue-700 text-white text-2xl font-black rounded-xl shadow-lg active:scale-95 transition py-4">
                                ANOTHER TRANSACTION
                            </button>
                            <button @click="logout"
                                class="w-full bg-gray-600 hover:bg-gray-700 text-white text-xl font-bold rounded-xl shadow-lg active:scale-95 transition py-4">
                                FINISH & EXIT
                            </button>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { accountService } from '@/services/accountService'

const router = useRouter()
const authStore = useAuthStore()

// State
const step = ref(1) // 1: Account, 2: Action, 3: Amount, 4: Result
const accounts = ref([])
const selectedAccount = ref(null)
const actionType = ref('') // 'WITHDRAW' or 'DEPOSIT'

const amount = ref('')
const loading = ref(true)
const isProcessing = ref(false)
const error = ref('')
const actionError = ref('')
const actionSuccess = ref('')

function formatBalance(bal) {
    if (bal === undefined || bal === null) return '0.00'
    return Number(bal).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
}

function appendNumber(num) {
    if (num === '.' && amount.value.includes('.')) return;
    // Limit decimal places
    if (amount.value.includes('.')) {
        const decimals = amount.value.split('.')[1];
        if (decimals && decimals.length >= 2) return;
    }
    if (amount.value === '0' && num !== '.') {
        amount.value = String(num);
    } else {
        amount.value += String(num);
    }
}

async function fetchAccounts() {
    try {
        const details = await accountService.getMyDetails()
        accounts.value = details.accounts || []

        // Update selected account balance if we just finished a transaction
        if (selectedAccount.value) {
            const updated = accounts.value.find(a => a.id === selectedAccount.value.id)
            if (updated) selectedAccount.value = updated
        }
    } catch (err) {
        console.error(err)
        error.value = 'Could not fetch your accounts.'
    } finally {
        loading.value = false
    }
}

onMounted(() => {
    fetchAccounts()
})

function selectAccount(account) {
    selectedAccount.value = account
    step.value = 2
}

function selectAction(type) {
    actionType.value = type
    amount.value = ''
    actionError.value = ''
    step.value = 3
}

async function processTransaction() {
    if (!amount.value || amount.value === '0') return

    actionError.value = ''
    actionSuccess.value = ''
    isProcessing.value = true

    try {
        const numAmount = Number(amount.value)

        if (actionType.value === 'DEPOSIT') {
            await accountService.deposit(selectedAccount.value.id, numAmount)
            actionSuccess.value = `Deposited €${amount.value}`
        } else {
            await accountService.withdraw(selectedAccount.value.id, numAmount)
            actionSuccess.value = `Withdrew €${amount.value}`
        }

        await fetchAccounts() // Refresh balances
        step.value = 4 // Go to Success Screen
    } catch (err) {
        actionError.value = err.response?.data?.message || err.message || 'Transaction failed'
    } finally {
        isProcessing.value = false
    }
}

function resetTransaction() {
    step.value = 1
    selectedAccount.value = null
    actionType.value = ''
    amount.value = ''
    actionError.value = ''
    actionSuccess.value = ''
}

function logout() {
    authStore.logout()
    router.push('/atm-login')
}
</script>