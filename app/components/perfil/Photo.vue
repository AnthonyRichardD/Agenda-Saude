<script setup lang="ts"></script>

<template>
  <div class="w-full flex flex-col items-center justify-center mb-2.5">
    <div class="relative w-[100px] h-[100px] bg-[var(--c-border-subtle)] rounded-full flex items-center justify-center overflow-hidden">
      <LucideUser :size="58" :color="'var(--c-brand)'" class="mb-[-8px]" />
      <div
        class="absolute bottom-0 right-0 h-[30px] w-[30px] rounded-full flex items-center justify-center bg-teal-800"
      >
        <LucideCamera color="#ffffff" :size="18" />
      </div>
    </div>
  </div>
</template>
