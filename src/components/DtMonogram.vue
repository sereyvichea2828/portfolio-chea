<script setup lang="ts">
interface Props {
  sizeClass?: string;
  iconClass?: string;
}

const props = withDefaults(defineProps<Props>(), {
  sizeClass: 'w-9 h-9',
  iconClass: 'w-5 h-4',
});
</script>

<template>
  <div
    :class="[
      props.sizeClass,
      'relative rounded-xl bg-primary border border-primary-dark/15 shadow-xs flex items-center justify-center shrink-0 transition-colors duration-200 group-hover:bg-slate-900',
    ]"
    aria-hidden="true"
  >
    <svg
      :class="[props.iconClass, 'relative z-10 text-white']"
      viewBox="0 0 80 60"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M 4 4
           L 76 4
           L 76 14
           L 61 14
           L 61 54
           L 52 45
           L 52 14
           L 43.5 14
           C 45.8 16.5 47 20 47 25
           L 47 33
           C 47 43 41 54 29 54
           L 2 54
           L 2 20
           L 12 20
           L 12 44
           L 28 44
           C 34 44 37 39 37 32
           L 37 27
           C 37 20 34 15 28 14
           L 14 14
           Z"
        fill="currentColor"
      />
    </svg>
  </div>
</template>
