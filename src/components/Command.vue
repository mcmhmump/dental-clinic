<!-- <script setup>
import { Carousel, Navigation, Slide } from 'vue3-carousel'
import 'vue3-carousel/carousel.css'
</script>

<template>
  <section id="comand" class="container px-4 py-10 sm:px-6 md:px-8 lg:py-16">
    <h2 class="mb-6 text-center text-[30px] font-medium text-dark-blue sm:text-[36px] lg:mb-10 lg:ml-20 lg:text-left lg:text-[48px]">
      Наша команда специалистов
    </h2>

    <Carousel
      :items-to-show="1"
      :wrap-around="true"
      :breakpoints="{
        768: { itemsToShow: 2 },
        1200: { itemsToShow: 3 }
      }"
    >
      <Slide>
        <div class="px-2">
          <article class="overflow-hidden rounded-[20px] border border-black bg-white text-dark-blue">
            <img src="../images/Ivanov.png" alt="Иванов Алексей Сергеевич" loading="lazy" class="h-[260px] w-full object-cover sm:h-[300px] lg:h-[371px]">
            <div class="p-5 sm:p-6">
              <h4 class="mb-5 text-center text-[20px] font-semibold">Иванов Алексей Сергеевич</h4>
              <p class="mb-5 text-[18px] sm:text-[20px]">Специальность: Стоматолог-терапевт</p>
              <p class="text-[18px] sm:text-[20px]">Стаж работы: 8 лет</p>
            </div>
          </article>
        </div>
      </Slide>

      <Slide>
        <div class="px-2">
          <article class="overflow-hidden rounded-[20px] border border-black bg-white text-dark-blue">
            <img src="../images/Petrova.png" alt="Петрова Мария Владимировна" loading="lazy" class="h-[260px] w-full object-cover sm:h-[300px] lg:h-[371px]">
            <div class="p-5 sm:p-6">
              <h4 class="mb-5 text-center text-[20px] font-semibold">Петрова Мария Владимировна</h4>
              <p class="mb-5 text-[18px] sm:text-[20px]">Специальность: Ортодонт</p>
              <p class="text-[18px] sm:text-[20px]">Стаж работы: 5 лет</p>
            </div>
          </article>
        </div>
      </Slide>

      <Slide>
        <div class="px-2">
          <article class="overflow-hidden rounded-[20px] border border-black bg-white text-dark-blue">
            <img src="../images/Sidorov.png" alt="Сидоров Дмитрий Александрович" loading="lazy" class="h-[260px] w-full object-cover sm:h-[300px] lg:h-[371px]">
            <div class="p-5 sm:p-6">
              <h4 class="mb-5 text-center text-[18px] font-semibold sm:text-[20px] lg:whitespace-nowrap">Сидоров Дмитрий Александрович</h4>
              <p class="mb-5 text-[18px] sm:text-[20px]">Специальность: Стоматолог-хирург</p>
              <p class="text-[18px] sm:text-[20px]">Стаж работы: 10 лет</p>
            </div>
          </article>
        </div>
      </Slide>

      <Slide>
        <div class="px-2">
          <article class="overflow-hidden rounded-[20px] border border-black bg-white text-dark-blue">
            <img src="../images/Sidorov.png" alt="Сидоров Дмитрий Александрович 2" loading="lazy" class="h-[260px] w-full object-cover sm:h-[300px] lg:h-[371px]">
            <div class="p-5 sm:p-6">
              <h4 class="mb-5 text-center text-[18px] font-semibold sm:text-[20px] lg:whitespace-nowrap">Сидоров Дмитрий Александрович 2</h4>
              <p class="mb-5 text-[18px] sm:text-[20px]">Специальность: Стоматолог-хирург</p>
              <p class="text-[18px] sm:text-[20px]">Стаж работы: 10 лет</p>
            </div>
          </article>
        </div>
      </Slide>

      <template #addons>
        <Navigation />
      </template>
    </Carousel>
  </section>
</template> -->
<script setup>
import { ref, onMounted } from 'vue'
import { Carousel, Navigation, Slide } from 'vue3-carousel'
import 'vue3-carousel/carousel.css'

import { getAllDoctors } from '../api/doctors'
import defaultDoctor from '../images/Sidorov.png'

const doctors = ref([])
const isLoading = ref(false)
const errorMessage = ref('')

const fetchDoctors = async () => {
  try {
    isLoading.value = true
    errorMessage.value = ''

    const response = await getAllDoctors()
    doctors.value = response.data.data
  } catch (error) {
    console.error('Ошибка загрузки врачей:', error)
    errorMessage.value = 'Не удалось загрузить врачей'
  } finally {
    isLoading.value = false
  }
}

onMounted(() => {
  fetchDoctors()
})
</script>

<template>
  <section id="comand" class="container px-4 py-10 sm:px-6 md:px-8 lg:py-16">
    <h2 class="mb-6 text-center text-[30px] font-medium text-dark-blue sm:text-[36px] lg:mb-10 lg:ml-20 lg:text-left lg:text-[48px]">Наша команда специалистов</h2>
    <div v-if="isLoading" class="text-center text-[20px] text-dark-blue">Загрузка врачей...</div>
    <div v-else-if="errorMessage" class="text-center text-[20px] text-red-500">{{ errorMessage }}</div>
    <Carousel
      v-else
      :items-to-show="1"
      :wrap-around="true"
      :breakpoints="{
        768: { itemsToShow: 2 },
        1200: { itemsToShow: 3 }
      }"
      >
      <Slide v-for="doctor in doctors" :key="doctor.id">
        <div class="px-2">
          <article class="overflow-hidden rounded-[20px] border border-black bg-white text-dark-blue">
            <img
              :src="doctor.photo || defaultDoctor"
              :alt="doctor.name"
              loading="lazy"
              class="h-[260px] w-full object-cover sm:h-[300px] lg:h-[371px]"
            >

            <div class="p-5 sm:p-6">
              <h4 class="mb-5 text-center text-[18px] font-semibold sm:text-[20px]">{{ doctor.name }}</h4>
              <p class="mb-5 text-[18px] sm:text-[20px]">Специальность: {{ doctor.specialty }}</p>
              <p class="mb-5 text-[18px] sm:text-[20px]">Стаж работы: {{ doctor.work_experience }} лет</p>
              <p class="text-[16px] leading-[1.4] sm:text-[18px]">{{ doctor.about }}</p>
            </div>
          </article>
        </div>
      </Slide>

      <template #addons>
        <Navigation />
      </template>
    </Carousel>
  </section>
</template>