<!-- <script>
</script>
<template>
    <section id="coment" class="container px-4 py-10 sm:px-6 md:px-8 lg:py-16">
        <h2 class="mb-6 text-center text-[30px] font-medium text-dark-blue sm:text-[36px] lg:mb-10 lg:ml-20 lg:text-left lg:text-[48px]">Клиенты о нас</h2>
        <div class="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-[22px]">
            <div class="min-h-[200px] rounded-[24px] border border-dark-blue bg-white p-5">
                <div class="mb-4 flex items-center gap-[14px] lg:mb-[18px]">
                    <img src="../images/Elena.png" alt="Елена К." loading="lazy" class="h-[54px] w-[54px] rounded-full object-cover">
                    <h3 class="text-[22px] text-dark-blue sm:text-[24px] lg:text-[25px]">Елена К.</h3>
                </div>
                <p class="text-[17px] leading-[1.4] text-dark-blue sm:text-[18px] lg:leading-[1.35]">
                    Я была на приеме у стоматолога с острой болью. Меня быстро приняли, сделали необходимые процедуры и назначили лечение. Очень понравилось отношение врачей — они действительно заботятся о своих пациентах. Теперь только сюда!
                </p>
            </div>
            <div class="min-h-[200px] rounded-[24px] border border-dark-blue bg-white p-5">
                <div class="mb-4 flex items-center gap-[14px] lg:mb-[18px]">
                    <img src="../images/Igor.png" alt="Игорь С." loading="lazy" class="h-[54px] w-[54px] rounded-full object-cover">
                    <h3 class="text-[22px] text-dark-blue sm:text-[24px] lg:text-[25px]">Игорь С.</h3>
                </div>
                <p class="text-[17px] leading-[1.4] text-dark-blue sm:text-[18px] lg:leading-[1.35]">
                    В этой клинике мне сделали ортодонтическое лечение. Я носил брекеты почти два года, и результат превзошел все ожидания! Персонал всегда был дружелюбен, а врачи объясняли каждый этап лечения. Рекомендую всем, кто хочет исправить свою улыбку!
                </p>
            </div>
            <div class="min-h-[200px] rounded-[24px] border border-dark-blue bg-white p-5 md:col-span-2 lg:col-span-1">
                <div class="mb-4 flex items-center gap-[14px] lg:mb-[18px]">
                    <img src="../images/Anna.png" alt="Анна П." loading="lazy" class="h-[54px] w-[54px] rounded-full object-cover">
                    <h3 class="text-[22px] text-dark-blue sm:text-[24px] lg:text-[25px]">Анна П.</h3>
                </div>
                <p class="text-[17px] leading-[1.4] text-dark-blue sm:text-[18px] lg:leading-[1.35]">
                    Я давно искала хорошую стоматологическую клинику, и, наконец, нашла «Здоровую Улыбку». Врачи здесь очень внимательные и профессиональные. Я делала чистку зубов и пломбировала одну дырочку — все прошло быстро и безболезненно. Обязательно приду снова!
                </p>
            </div>
        </div>
    </section>
</template> -->
<script setup>
import {ref, onMounted} from 'vue'
import { getAllReviews } from '../api/reviews';
const reviews = ref([])
const isLoading = ref(false)
const errorMessage = ref('')
const fetchReviews = async () => {
    try{
        isLoading.value = true
        errorMessage.value = ''
        const response = await getAllReviews()
        reviews.value = response.data.data
    } catch(error){
        console.error('Ошибка загрузки отзывов клиентов:', error)
        errorMessage.value = 'Не удалось загрузить отзывы клиентов'
    } finally{
        isLoading.value = false
    }
}
onMounted(() =>{
    fetchReviews()
})
</script>
<template>
    <section id="coment" class="container px-4 py-10 sm:px-6 md:px-8 lg:py-16">
        <h2 class="mb-6 text-center text-[30px] font-medium text-dark-blue sm:text-[36px] lg:mb-10 lg:ml-20 lg:text-left lg:text-[48px]">Клиенты о нас</h2>
        <div v-if="isLoading" class="text-center text-[20px] text-dark-blue">Загрузка услуг...</div>
        <div v-else-if="errorMessage" class="text-center text-[20px] text-red-500">{{ errorMessage }}</div>
        <div v-else class="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-[22px]">
            <div v-for="review in reviews" :key="review.id" class="min-h-[200px] rounded-[24px] border border-dark-blue bg-white p-5">
                <div class="mb-4 flex items-center gap-[14px] lg:mb-[18px]">
                    <img src="../images/Elena.png" alt="Елена К." loading="lazy" class="h-[54px] w-[54px] rounded-full object-cover">
                    <h3 class="text-[22px] text-dark-blue sm:text-[24px] lg:text-[25px]">{{review.name}}</h3>
                </div>
                <p class="text-[17px] leading-[1.4] text-dark-blue sm:text-[18px] lg:leading-[1.35]">{{ review.text }}</p>
            </div>
        </div>
    </section>
</template>