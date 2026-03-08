<script setup lang="ts">
import { ref, watch, nextTick } from 'vue';
import { useChat } from '../composables/useChat';
import { cn } from '../lib/utils';
import type { User } from '../types';

const props = defineProps<{
    user: User;
    channel: string;
}>();

const { messages, connected, send } = useChat(
    props.user.id,
    props.user.username,
    props.channel
);

const input = ref('');
const scrollEl = ref<HTMLElement | null>(null);

watch(
    () => messages.value.length,
    async () => {
        await nextTick();
        if (scrollEl.value) {
            scrollEl.value.scrollTop = scrollEl.value.scrollHeight;
        }
    }
);

function handleSend() {
    if (!input.value.trim()) return;
    send(input.value);
    input.value = '';
}

function formatTime(iso: string) {
    return new Date(iso).toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit'
    });
}
</script>

<template>
    <div
        class="flex flex-col bg-white rounded-2xl shadow-xl overflow-hidden h-full relative"
    >
        <!-- Header -->
        <div
            class="relative z-10 px-5 py-3.5 border-b border-gray-100 flex items-center justify-between bg-white/90 backdrop-blur-sm"
        >
            <span class="font-semibold text-gray-800 text-sm"
                ># {{ props.channel }}</span
            >
            <div class="flex items-center gap-2">
                <!-- User badge -->
                <div
                    :class="
                        cn(
                            'flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium text-white',
                            props.user.bgClass
                        )
                    "
                >
                    <span>{{ props.user.initials }}</span>
                    <span>{{ props.user.username }}</span>
                </div>
                <!-- Connection indicator -->
                <div
                    :class="
                        cn(
                            'w-2 h-2 rounded-full transition-colors duration-300',
                            connected ? 'bg-green-400' : 'bg-gray-300'
                        )
                    "
                    :title="connected ? 'Connected' : 'Connecting...'"
                />
            </div>
        </div>

        <!-- Messages -->
        <div
            ref="scrollEl"
            class="messages-scroll relative z-10 flex-1 overflow-y-auto px-4 py-4"
        >
            <TransitionGroup
                name="slide-up"
                tag="div"
                class="flex flex-col gap-3"
            >
                <div
                    v-for="msg in messages"
                    :key="msg.id"
                    :class="
                        cn(
                            'flex items-end gap-2',
                            msg.userId === props.user.id
                                ? 'flex-row-reverse'
                                : 'flex-row'
                        )
                    "
                >
                    <!-- Avatar -->
                    <div
                        :class="
                            cn(
                                'w-8 h-8 rounded-full shrink-0 flex items-center justify-center text-white text-xs font-bold shadow-sm',
                                props.user.bgClass
                            )
                        "
                    >
                        {{ msg.username.slice(0, 2).toUpperCase() }}
                    </div>
                    <!-- Bubble -->
                    <div
                        :class="
                            cn(
                                'flex flex-col gap-0.5 max-w-[65%]',
                                msg.userId === props.user.id
                                    ? 'items-end'
                                    : 'items-start'
                            )
                        "
                    >
                        <span class="text-[10px] text-gray-400 px-1">
                            {{
                                msg.userId === props.user.id
                                    ? 'You'
                                    : msg.username
                            }}
                            · {{ formatTime(msg.timestamp) }}
                        </span>
                        <div
                            :class="
                                cn(
                                    'px-3.5 py-2 rounded-2xl text-sm leading-relaxed shadow-sm',
                                    msg.userId === props.user.id
                                        ? 'bg-blue-500 text-white rounded-br-sm'
                                        : 'bg-gray-100 text-gray-800 rounded-bl-sm'
                                )
                            "
                        >
                            {{ msg.text }}
                        </div>
                    </div>
                </div>
            </TransitionGroup>

            <!-- Empty state -->
            <div
                v-if="messages.length === 0"
                class="flex flex-col items-center justify-center h-full text-gray-300 select-none"
            >
                <p class="text-xs">No messages yet</p>
            </div>
        </div>

        <!-- Input -->
        <div
            class="relative z-10 px-4 py-3 border-t border-gray-100 bg-white/90 backdrop-blur-sm"
        >
            <div
                class="flex items-center gap-2 bg-gray-50 rounded-xl px-3 py-2 border border-gray-200 focus-within:border-blue-300 focus-within:ring-2 focus-within:ring-blue-100 transition-all"
            >
                <input
                    v-model="input"
                    type="text"
                    placeholder="Write a message..."
                    class="flex-1 bg-transparent text-sm text-gray-700 placeholder-gray-400 outline-none"
                    :disabled="!connected"
                    @keydown.enter="handleSend"
                />
                <button
                    :class="
                        cn(
                            'flex items-center justify-center h-7 px-2 rounded-lg transition-all',
                            connected && input.trim()
                                ? 'bg-blue-500 hover:bg-blue-600 text-white shadow-sm'
                                : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                        )
                    "
                    :disabled="!connected || !input.trim()"
                    @click="handleSend"
                >
                    Send
                </button>
            </div>
        </div>
    </div>
</template>
