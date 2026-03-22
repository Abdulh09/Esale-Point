const storeSlider = new Swiper("#store-slider", {
    slidesPerView: "auto",
    centeredSlides: true,
    lazyLoading: true,
    loop: true,
    spaceBetween: 3,
    // autoplay: {
    //     delay: 2500,
    //     disableOnInteraction: false,
    // },
    keyboard: {
        enabled: true,
    },
    navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev',
    },

    // Responsive breakpoints
    // breakpoints: {
    //     640: {
    //         slidesPerView: 1.25,
    //         spaceBetween: 2,
    //     },
    //     1024: {
    //         slidesPerView: 1,
    //         spaceBetween: 3,
    //     },
    // },
});
const productSlider = new Swiper("#product-slider", {
    slidesPerView: "auto",
    centeredSlides: true,
    lazyLoading: true,
    loop: true,
    keyboard: {
        enabled: true,
    },
    navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev',
    },
});
const product2Slider = new Swiper("#product2-slider", {
    slidesPerView: "auto",
    centeredSlides: true,
    lazyLoading: true,
    loop: true,
    keyboard: {
        enabled: true,
    },
    navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev',
    },
});

// Script For Find The OverFlow Element In The Website.

// var docWidth = document.documentElement.offsetWidth;
// [].forEach.call(document.querySelectorAll('*'), function(el) {
//   if (el.offsetWidth > docWidth) {
//     console.log(el); // Logs the overflowing element to the console
//     el.style.border = '1px solid red'; // Visually highlights the element
//   }
// });
$(document).ready(function () {
    $(".showBtn").click(function () {
        $('.card').removeClass("active");
        $(this).parent().parent('.card').addClass("active");
    });
    $(".hideBtn").click(function () {
        $(this).parent().parent().parent('.card').removeClass("active");
    });
});
