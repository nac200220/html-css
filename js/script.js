var swiper1 = new Swiper(".mySwiper", {
  slidesPerView: 1.2,
  spaceBetween: 15,
  grabCursor: true,
  slidesOffsetAfter: 0,
  normalizeSlideIndex: true,
  touchEventsTarget: "container",

  freeMode: {
    enabled: true,
    sticky: false,
  },

  pagination: {
    el: ".swiper-pagination",
    clickable: false,
  },

  navigation: {
    nextEl: ".learning-next",
    prevEl: ".learning-prev",
  },

  breakpoints: {
    769: { slidesPerView: 2.2 },
    1024: {
      slidesPerView: 3,
      freeMode: false,
    },
  },
});

var swiperRabbinic = new Swiper(".mySwiper_rabbinic", {
  slidesPerView: 1.3,
  spaceBetween: 10,
  slidesPerGroup: 1,
  watchOverflow: false,
  centeredSlides: false,
  slidesOffsetAfter: 0,
  normalizeSlideIndex: true,

  navigation: {
    nextEl: ".rabbinic-next",
    prevEl: ".rabbinic-prev",
  },

  scrollbar: {
    el: ".swiper-scrollbar",
    draggable: true,
  },

  breakpoints: {
    769: { slidesPerView: 2.0, spaceBetween: 15 },
    1024: { slidesPerView: 2.2, spaceBetween: 20 },
  },
});

document.addEventListener("click", function (e) {
  const showBtn = e.target.closest(".show-detail");
  const hideBtn = e.target.closest(".hide-detail");

  if (showBtn) {
    showBtn.closest(".card-item").classList.add("active");
    console.log("Chào");
  }

  if (hideBtn) {
    hideBtn.closest(".card-item").classList.remove("active");
    console.log("KT");
  }
});

document.addEventListener("click", function (e) {
  const card = e.target.closest(".card-item");
  if (!card) return;
  if (e.target.closest("a, button")) return;

  card.classList.toggle("active");
});

const toggle = document.querySelector(".mobile-toggle");
const header = document.querySelector(".header-logo");
const menuIcon = document.getElementById("header-icon");
toggle.addEventListener("click", () => {
  header.classList.toggle("active");
  if (header.classList.contains("active")) {
    menuIcon.classList.replace("fa-bars", "fa-xmark");
  } else {
    menuIcon.classList.replace("fa-xmark", "fa-bars");
  }
});
