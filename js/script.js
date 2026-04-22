var swiper1 = new Swiper(".mySwiper", {
  slidesPerView: 1.1,
  spaceBetween: 15,
  grabCursor: true,
  slidesOffsetAfter: 0,
  normalizeSlideIndex: true,
  touchEventsTarget: "wrapper",
  preventClicks: false,
  preventClicksPropagation: false,
  touchStartPreventDefault: false,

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
    769: {
      slidesPerView: 2.2,
      freeMode: {
        enabled: false,
      },
    },
    1025: {
      slidesPerView: 3.2,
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
    draggable: false,
  },

  breakpoints: {
    769: { slidesPerView: 2.0, spaceBetween: 15 },
    1025: { slidesPerView: 2.2, spaceBetween: 20 },
  },
});

document.addEventListener("click", function (e) {
  const card = e.target.closest(".card-item");
  if (!card) return;

  if (e.target.closest(".show-detail")) {
    card.classList.add("active");
    return;
  }

  if (e.target.closest(".hide-detail")) {
    card.classList.remove("active");
    return;
  }

  if (!e.target.closest("a, button")) {
    card.classList.toggle("active");
  }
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

document.addEventListener("click", function (e) {
  const btn = e.target.closest(".open-modal");
  if (!btn) return;

  if (window.innerWidth <= 1024) return;

  e.preventDefault();

  const box = btn.closest(".inner-box");
  if (!box) return;

  const title = box.querySelector(".inner-title")?.innerText || "";
  const img = box.querySelector(".hidden-img")?.src || "";

  document.getElementById("modalInterest").innerText = title;
  document.getElementById("modalImage").src = img;

  document.querySelector(".modal-right").classList.remove("submitted");
  document.getElementById("eventModal").classList.add("active");

  document.getElementById("eventModal").classList.add("active");
});

document.getElementById("modalClose").addEventListener("click", function () {
  document.getElementById("eventModal").classList.remove("active");
});

const btn = document.getElementById("btnSubmit_Paraticipate");
const modalRight = document.querySelector(".modal-right");

btn.addEventListener("click", function (e) {
  e.preventDefault();
  modalRight.classList.add("submitted");
});

/*counter */
const counters = document.querySelectorAll(".stats-number");

const runCounter = (counter) => {
  const target = +counter.dataset.target;
  const hasPlus = counter.innerText.includes("+");

  let count = 0;

  const update = () => {
    const increment = target / 100;

    if (count < target) {
      count += increment;
      counter.innerText = Math.ceil(count) + (hasPlus ? "+" : "");
      requestAnimationFrame(update);
    } else {
      counter.innerText = target + (hasPlus ? "+" : "");
    }
  };

  update();
};

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        runCounter(entry.target);
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.5 },
);

counters.forEach((counter) => observer.observe(counter));
