<script setup>
import Menu from './Menu.vue';
</script>
<template>
    <div class="relative min-h-screen overflow-hidden">
        <div class="absolute inset-0 bg-picture"></div> <!--слой с фоновым изображением-->
        <Menu />
        <section class="relative z-10 flex min-h-[calc(100vh-100px)] flex-col justify-center px-4 pb-10 pt-10 text-dark-blue sm:px-6 md:px-10 lg:px-[130px] lg:pt-[2%]">
            <h2 class="max-w-[900px] text-[28px] font-[300] leading-[1.3] sm:text-[36px] md:text-[42px] lg:text-[48px] lg:leading-[1.5]">Профессионализм и забота в<br class="hidden sm:block" />каждой процедуре!</h2>
            <div class="mt-8 flex flex-col gap-4 sm:mt-10 sm:flex-row sm:items-center sm:gap-6 lg:mt-[54px] lg:gap-[47px]">
                <button
                    type="button"
                    class="h-[50px] rounded-[10px] bg-blue px-8 text-[18px] font-normal text-white transition-colors duration-200 hover:bg-sky-blue sm:px-10 lg:px-[74px] lg:text-[20px]">
                    Услуги
                </button>
                <button
                    type="button"
                    class="h-[50px] rounded-[10px] bg-blue px-8 text-[18px] font-normal text-white transition-colors duration-200 hover:bg-sky-blue sm:px-10 lg:px-[74px] lg:text-[20px]">
                    Контакты
                </button>
            </div>
        </section>
    </div>
</template>