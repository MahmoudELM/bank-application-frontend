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
                    <AtmAccountSelection v-if="step === 1" :accounts="accounts" @selectAccount="selectAccount" />

                    <!-- STEP 2: Choose Action -->
                    <AtmActionSelection v-if="step === 2" @selectAction="selectAction" />

                    <!-- STEP 3: Enter Amount -->
                    <AtmAmountInput v-if="step === 3" :actionType="actionType" :actionError="actionError"
                        :isProcessing="isProcessing" v-model="amount" @proceed="processTransaction" />

                    <!-- STEP 4: Confirmation -->
                    <AtmConfirmation v-if="step === 4" :actionSuccess="actionSuccess"
                        :accountBalance="selectedAccount?.balance" @reset="resetTransaction" @exit="logout" />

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
import { transactionService } from '@/services/transactionService'

import AtmAccountSelection from '@/components/organisms/AtmAccountSelection.vue'
import AtmActionSelection from '@/components/organisms/AtmActionSelection.vue'
import AtmAmountInput from '@/components/organisms/AtmAmountInput.vue'
import AtmConfirmation from '@/components/organisms/AtmConfirmation.vue'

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
            await transactionService.deposit(selectedAccount.value.id, numAmount)
            actionSuccess.value = `Deposited €${amount.value}`
        } else {
            await transactionService.withdraw(selectedAccount.value.id, numAmount)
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