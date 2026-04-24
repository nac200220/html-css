jQuery(document).ready(function ($) {
  $(document).on("click", ".card-item", function (e) {
    const $target = $(e.target);
    const $card = $(this);

    if ($target.closest(".show-detail").length) {
      $card.addClass("active");
      return;
    }

    if ($target.closest(".hide-detail").length) {
      $card.removeClass("active");
      return;
    }

    if (!$target.closest("a, button").length) {
      $card.toggleClass("active");
    }
  });

  $(".mobile-toggle").on("click", function () {
    const $header = $(".header-logo");
    const $icon = $("#header-icon");

    $header.toggleClass("active");

    if ($header.hasClass("active")) {
      $icon.removeClass("fa-bars").addClass("fa-xmark");
    } else {
      $icon.removeClass("fa-xmark").addClass("fa-bars");
    }
  });

  $(document).on("click", ".open-modal", function (e) {
    if ($(window).width() <= 1024) return;

    e.preventDefault();

    const $box = $(this).closest(".inner-box");

    const title = $box.find(".inner-title").text() || "";
    const img = $box.find(".hidden-img").attr("src") || "";

    $("#modalInterest").text(title);
    $("#modalImage").attr("src", img);

    $(".modal-right").removeClass("submitted");
    $("#eventModal").addClass("active");
  });

  $("#modalClose").on("click", function () {
    $("#eventModal").removeClass("active");
  });

  $("#btnSubmit_Paraticipate").on("click", function (e) {
    e.preventDefault();
    $(".modal-right").addClass("submitted");
  });

  const counters = $(".stats-number");

  const runCounter = (counter) => {
    const target = +counter.data("target");
    const hasPlus = counter.text().includes("+");

    let count = 0;

    const update = () => {
      const increment = target / 100;

      if (count < target) {
        count += increment;
        counter.text(Math.ceil(count) + (hasPlus ? "+" : ""));
        requestAnimationFrame(update);
      } else {
        counter.text(target + (hasPlus ? "+" : ""));
      }
    };

    update();
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          runCounter($(entry.target));
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 },
  );

  counters.each(function () {
    observer.observe(this);
  });

  if ($(".mySwiper").length) {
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
  }

  if ($(".mySwiper_rabbinic").length) {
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
  }
});
