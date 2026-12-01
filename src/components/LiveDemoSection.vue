<script setup lang="ts">
// Invites portfolio visitors to try the StockPilot demo at /stockpilot.
import { ArrowUpRight } from 'lucide-vue-next';
</script>

<template>
  <section id="live-demo" class="py-12 sm:py-16 relative z-10 scroll-mt-24" aria-labelledby="live-demo-title">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
      <div class="lg:col-span-7 space-y-4">
        <p class="text-xs sm:text-sm font-semibold text-primary">គម្រោងសាកល្បង</p>
        <h2 id="live-demo-title" class="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 font-heading leading-snug">
          កម្មវិធីគ្រប់គ្រងស្តុកទំនិញ សម្រាប់ហាង និងអាជីវកម្ម
        </h2>
        <p class="text-sm sm:text-base text-slate-600 leading-relaxed max-w-xl">
          ជួយឱ្យអ្នកដឹងថាទំនិញនៅសល់ប៉ុន្មាន មុខណាជិតអស់ និងត្រូវបញ្ជាទិញអ្វីបន្ថែម។ អ្នកគ្រាន់តែសរសេរប្រាប់ ជំនួយការក្នុងកម្មវិធីនឹងជួយអ្នក។
        </p>

        <div class="pt-1 space-y-3">
          <RouterLink to="/stockpilot" class="btn-studio-ink w-full sm:w-auto justify-center">
            <span>សាកល្បងប្រើកម្មវិធី</span>
            <ArrowUpRight class="w-4 h-4" aria-hidden="true" />
          </RouterLink>
          <!-- Keep this note: the demo has no real data and no real AI model. -->
          <p class="text-xs text-slate-500 leading-relaxed">
            នេះជាកំណែសាកល្បង។ ទិន្នន័យទាំងអស់គ្រាន់តែជាគំរូ ហើយជំនួយការយល់តែសំណួរ និងពាក្យបញ្ជាមួយចំនួនប៉ុណ្ណោះ។
          </p>
        </div>
      </div>

      <!-- A real example from the demo -->
      <figure class="lg:col-span-5 studio-card p-5 space-y-4">
        <figcaption class="text-sm font-bold text-slate-900">ឧទាហរណ៍៖ ពេលលក់ទំនិញ</figcaption>
        <div class="space-y-1 text-right">
          <p class="text-xs text-slate-500">អ្នកសរសេរ</p>
          <p class="ml-auto w-fit max-w-[85%] rounded-xl rounded-tr-sm bg-slate-900 px-3.5 py-2 text-left text-sm text-white">
            លក់នំក្រ័រសង់ ៥
          </p>
        </div>
        <div class="space-y-1">
          <p class="text-xs text-slate-500">ជំនួយការឆ្លើយ</p>
          <p class="w-fit max-w-[90%] rounded-xl rounded-tl-sm bg-slate-100 px-3.5 py-2 text-sm text-slate-800 leading-relaxed">
            បានកត់ត្រាការលក់រួចរាល់។ នំក្រ័រសង់ពីមុនមាន 18 ឥឡូវនៅសល់ 13។
          </p>
        </div>
      </figure>
    </div>
  </section>
</template>
