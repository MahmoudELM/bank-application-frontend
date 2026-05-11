<template>
    <MainLayout>
        <div class="p-6 max-w-5xl mx-auto w-full">
            <!-- Header Section -->
            <div class="mb-8">
                <p class="text-2xl text-gray-600">
                    Overview
                </p>
            </div>

            <!-- Loading State -->
            <div v-if="loading" class="flex justify-center items-center py-12">
                <LoadingSpinner class="w-8 h-8 text-orange-500" />
                <span class="ml-3 text-gray-500">Loading your account details...</span>
            </div>

            <!-- Error State -->
            <div v-else-if="error" class="bg-red-50 text-red-600 p-4 rounded-md border border-red-200">
                {{ error }}
            </div>

            <!-- Content State -->
            <div v-else>
                <!-- Total Balance Card -->


                <!-- Accounts List -->
                <div class="space-y-6">
                    <AccountListCard title="Current accounts" :accounts="currentAccounts" :user="user" />
                    <AccountListCard v-if="savingsAccounts.length > 0" title="Savings accounts" iconType="savings"
                        :accounts="savingsAccounts" :user="user" />
                </div>
            </div>
        </div>
    </MainLayout>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue';
import { me } from '@/services/authService';
import { accountService } from '@/services/accountService';

import MainLayout from '@/components/templates/MainLayout.vue';
import LoadingSpinner from '@/components/atoms/LoadingSpinner.vue';
import AccountListCard from '@/components/organisms/AccountListCard.vue';

const user = ref(null);
const accounts = ref([]);
const totalBalance = ref(0);
const loading = ref(true);
const error = ref('');

const currentAccounts = computed(() => accounts.value.filter(a => a.accountType !== 'SAVINGS'));
const savingsAccounts = computed(() => accounts.value.filter(a => a.accountType === 'SAVINGS'));

const formattedTotalBalance = computed(() => {
    return Number(totalBalance.value).toLocaleString('nl-NL', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    });
});

onMounted(async () => {
    try {
        loading.value = true;

        // Fetch both user and accounts data in parallel
        const [userData, accountsData] = await Promise.all([
            me(),
            accountService.getMyDetails()
        ]);

        user.value = userData;
        accounts.value = accountsData.accounts || [];
        totalBalance.value = accountsData.totalBalance || 0;

    } catch (err) {
        console.error('Error fetching overview data:', err);
        error.value = 'Failed to load account details. Please try again later.';
    } finally {
        loading.value = false;
    }
});
</script>
