<script setup>
import BaseButton from './BaseButton.vue';
import { XMarkIcon } from '@heroicons/vue/24/outline';
import { validateSelectOptions } from '@/validator';


defineProps({
    options: {
        required: true,
        type: Array,
        validator: validateSelectOptions
    },
    placeholder: {
        required: true,
        type: String
    },
    selected: Number
})
</script>

<template>
    <div class="flex gap-2">
        <BaseButton>
            <XMarkIcon class="h-8" />
        </BaseButton>
        <select class="truncate w-full rounded bg-gray-100 py-1 px-2 text-2xl">
            <option selected disabled value="">{{ placeholder }}</option>
            <option v-for="{ value, label } in options" :key="value" :value="value" :selected="value === selected">
                {{ label }}
            </option>
        </select>
    </div>
</template>