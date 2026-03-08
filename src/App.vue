<script setup lang="ts">
import ChatWindow from './components/ChatWindow.vue';
import type { User } from './types';

const users: User[] = [
    { id: 'alice', username: 'Alice', bgClass: 'bg-indigo-500', initials: 'AL' },
    { id: 'bob', username: 'Bob', bgClass: 'bg-orange-500', initials: 'BO' }
];
</script>

<template>
    <div
        class="min-h-screen bg-linear-to-br from-slate-100 to-blue-50 flex items-center justify-center p-6"
    >
        <div class="w-full max-w-5xl">
            <h1
                class="text-center text-2xl font-bold text-gray-700 mb-6 tracking-tight"
            >
                SeChat
                <span class="text-gray-400 font-normal text-lg"
                    >- two windows</span
                >
            </h1>
            <div class="grid grid-cols-2 gap-5 h-145">
                <ChatWindow
                    v-for="user in users"
                    :key="user.id"
                    :user="user"
                    channel="general"
                />
            </div>
        </div>
    </div>
</template>
