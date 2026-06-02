<script>
</script>
<template>
    <section id="contact" class="container px-4 py-10 sm:px-6 md:px-8 lg:py-16">
        <h2 class="mb-8 text-center text-[30px] font-medium text-dark-blue sm:text-[36px] lg:mb-15 lg:ml-20 lg:text-left lg:text-[48px]">Контакты</h2>
        <div class="flex flex-col gap-10 lg:flex-row lg:items-stretch lg:justify-between">
            <!--Левая часть-->
            <div class="flex flex-col gap-5 text-blue font-normal lg:ml-20 lg:w-[48%]">
                <div class="flex items-center gap-4 sm:gap-6 lg:gap-10 lg:mb-[30px]">
                    <img src="../images/Phone.png" alt="Phone" loading="lazy" class="h-[30px] w-[30px] object-contain sm:h-[34px] sm:w-[34px] lg:h-[38px] lg:w-[38px]">
                    <p class="text-[20px] text-blue sm:text-[22px] lg:text-[25px]">+7 (777) 777-77-77</p>
                </div>
                <div class="flex items-center gap-4 sm:gap-6 lg:gap-10 lg:mb-[30px]">
                    <img src="../images/Map.png" alt="Address" loading="lazy" class="h-[30px] w-[30px] object-contain sm:h-[34px] sm:w-[34px] lg:h-[38px] lg:w-[38px]">
                    <p class="text-[20px] text-blue sm:text-[22px] lg:text-[25px]">г. Москва, ш Хорошёвское, д. 45</p>
                </div>
                <div class="flex items-center gap-4 sm:gap-6 lg:gap-10 lg:mb-[50px]">
                    <img src="../images/Question.png" alt="Question" loading="lazy" class="h-[30px] w-[30px] object-contain sm:h-[34px] sm:w-[34px] lg:h-[38px] lg:w-[38px]">
                    <p class="text-[20px] text-blue sm:text-[22px] lg:text-[25px]">Задать вопрос: help@dentistry.ru</p>
                </div>
                <div class="flex items-center gap-6 lg:gap-10">
                    <a href="#" aria-label="Telegram" class="block h-[42px] w-[42px] sm:h-[46px] sm:w-[46px] lg:h-[48px] lg:w-[48px]">
                        <img src="../images/Telegram.png" alt="Telegram" loading="lazy" class="block h-full w-full object-contain">
                    </a>

                    <a href="#" aria-label="WhatsApp" class="block h-[42px] w-[42px] sm:h-[46px] sm:w-[46px] lg:h-[48px] lg:w-[48px]">
                        <img src="../images/Whatsap.png" alt="WhatsApp" loading="lazy" class="block h-full w-full object-contain">
                    </a>

                    <a href="#" aria-label="VK" class="block h-[42px] w-[42px] sm:h-[46px] sm:w-[46px] lg:h-[48px] lg:w-[48px]">
                        <img src="../images/Vk.png" alt="VK" loading="lazy" class="block h-full w-full object-contain">
                    </a>
                </div>
            </div>
            <!--Правая часть-->
            <div class="w-full rounded-[20px] bg-blue text-white lg:mr-20 lg:max-w-[550px]">
                <h3 class="px-4 pt-6 text-center text-[28px] sm:text-[30px] lg:mt-[5%] lg:text-[32px]">Запись на прием</h3>
                <form class="flex flex-col gap-8 px-5 py-6 text-[18px] font-normal sm:px-8 sm:py-8 sm:text-[20px] lg:gap-10 lg:px-10">
                    <div class="relative">
                        <input type="text" placeholder="ФИО*" class="w-full bg-transparent px-4 pb-2 outline-none placeholder-white">
                        <div class="absolute bottom-0 left-0 h-6 w-full border-b-2 border-l-2 border-r-2 border-white"></div>
                    </div>
                    <div class="relative">
                        <select class="w-full appearance-none bg-transparent px-4 pb-2 text-white outline-none cursor-pointer">
                            <option class="text-black">Выберите специалиста*</option>
                        </select>
                        <div class="absolute bottom-0 left-0 h-6 w-full border-b-2 border-l-2 border-r-2 border-white"></div>
                    </div>
                    <div class="relative">
                        <select class="w-full appearance-none bg-transparent px-4 pb-2 text-white outline-none cursor-pointer">
                            <option class="text-black">Выберите дату*</option>
                        </select>
                        <div class="absolute bottom-0 left-0 h-6 w-full border-b-2 border-l-2 border-r-2 border-white"></div>
                    </div>
                    <div class="relative">
                        <select class="w-full appearance-none bg-transparent px-4 pb-2 text-white outline-none cursor-pointer">
                            <option class="text-black">Выберите время*</option>
                        </select>
                        <div class="absolute bottom-0 left-0 h-6 w-full border-b-2 border-l-2 border-r-2 border-white"></div>
                    </div>
                    <div class="relative">
                        <input type="tel" placeholder="Номер телефона*" class="w-full bg-transparent px-4 pb-2 outline-none placeholder-white">
                        <div class="absolute bottom-0 left-0 h-6 w-full border-b-2 border-l-2 border-r-2 border-white"></div>
                    </div>
                    <div class="relative">
                        <input type="email" placeholder="Email*" class="w-full bg-transparent px-4 pb-2 outline-none placeholder-white">
                        <div class="absolute bottom-0 left-0 h-6 w-full border-b-2 border-l-2 border-r-2 border-white"></div>
                    </div>
                    <p class="text-[11px] opacity-90 sm:text-[12px]">
                    Нажимая кнопку, вы даете согласие на обработку ваших персональных данных.<br>
                        <a href="#" class="underline hover:no-underline">Политика конфиденциальности</a>
                    </p>
                    <div class="flex justify-center">
                        <button class="h-[43px] w-full max-w-[220px] rounded-[10px] bg-white text-[18px] text-blue transition-colors duration-200 hover:bg-sky-blue sm:text-[20px]">
                            Записаться
                        </button>
                    </div>
                </form>
            </div>
        </div>
    </section>
</template>