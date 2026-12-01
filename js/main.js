document.addEventListener("DOMContentLoaded", function () {
  // ==========================================
  // 1. HEADER & NAVIGATION LOGIC
  // ==========================================
  const siteHeader = document.getElementById("siteHeader");
  const hamburgerBtn = document.getElementById("hamburgerBtn");
  const primaryNav = document.getElementById("primaryNav");
  const dropdownItems = document.querySelectorAll(".nav-item.has-dropdown");

  // Dropdown बंद करने का फंक्शन
  function closeAllDropdowns(exceptItem) {
    dropdownItems.forEach(function (item) {
      if (item !== exceptItem) {
        item.classList.remove("accordion-open", "dropdown-open");
        const trigger = item.querySelector(".dropdown-trigger");
        if (trigger) trigger.setAttribute("aria-expanded", "false");
      }
    });
  }

  // Sticky Header Shadow
  function updateHeaderShadow() {
    if (!siteHeader) return;
    if (window.scrollY > 10) {
      siteHeader.classList.add("scrolled");
    } else {
      siteHeader.classList.remove("scrolled");
    }
  }
  window.addEventListener("scroll", updateHeaderShadow, { passive: true });
  updateHeaderShadow();

  // Hamburger Menu Toggle
  if (hamburgerBtn && primaryNav) {
    hamburgerBtn.addEventListener("click", function (event) {
      event.stopPropagation();
      const isOpen = primaryNav.classList.toggle("open");
      hamburgerBtn.classList.toggle("active", isOpen);
      hamburgerBtn.setAttribute("aria-expanded", isOpen ? "true" : "false");
      if (!isOpen) closeAllDropdowns(null);
    });
  }

  // Mobile Accordion Dropdowns (टॉगल लॉजिक)
  dropdownItems.forEach(function (item) {
    const trigger = item.querySelector(".dropdown-trigger");
    if (!trigger) return;

    trigger.addEventListener("click", function (event) {
      if (window.innerWidth <= 768) {
        event.preventDefault();
        const isAlreadyOpen = item.classList.contains("accordion-open");
        
        // सबको बंद करें
        closeAllDropdowns(null);

        // अगर पहले से खुला नहीं है, तो खोलें
        if (!isAlreadyOpen) {
          item.classList.add("accordion-open");
        }
      }
    });
  });

  // बाहर क्लिक करने पर ड्रॉपडाउन बंद करें
  document.addEventListener("click", function (event) {
    if (siteHeader && !siteHeader.contains(event.target)) {
      closeAllDropdowns(null);
      if (primaryNav && primaryNav.classList.contains("open")) {
        primaryNav.classList.remove("open");
        if (hamburgerBtn) {
          hamburgerBtn.classList.remove("active");
          hamburgerBtn.setAttribute("aria-expanded", "false");
        }
      }
    }
  });

  // Resize पर ड्रॉपडाउन रीसेट करें
  window.addEventListener("resize", function () {
    closeAllDropdowns(null);
    if (window.innerWidth > 768 && primaryNav) {
      primaryNav.classList.remove("open");
      if (hamburgerBtn) {
        hamburgerBtn.classList.remove("active");
        hamburgerBtn.setAttribute("aria-expanded", "false");
      }
    }
  });

  // Scroll करते समय ड्रॉपडाउन छिपाना
  window.addEventListener("scroll", function () {
    document.body.classList.add("is-scrolling");
    clearTimeout(window.scrollTimeout);
    window.scrollTimeout = setTimeout(function () {
      document.body.classList.remove("is-scrolling");
    }, 200);
  });

  // ==========================================
  // 2. MOBILE SLIDER LOGIC (HDFC STYLE)
  // ==========================================
  const sliderWrapper = document.getElementById("hdfcSliderWrapper");
  const sliderTrack = document.getElementById("hdfcSliderTrack");
  const paginationContainer = document.getElementById("hdfcPagination");
  const prevBtn = document.getElementById("hdfcPrevBtn");
  const nextBtn = document.getElementById("hdfcNextBtn");

  if (sliderWrapper && sliderTrack && paginationContainer) {
    const slides = Array.from(sliderTrack.children);
    const totalSlides = slides.length;
    let currentIndex = 0;
    let autoSlideTimer = null;

    let touchStartX = 0;
    let touchCurrentX = 0;
    let isSwiping = false;

    slides.forEach((_, index) => {
      const dot = document.createElement("button");
      dot.className = index === 0 ? "hdfc-dot active" : "hdfc-dot";
      dot.addEventListener("click", () => {
        goToSlide(index);
        resetTimer();
      });
      paginationContainer.appendChild(dot);
    });

    const dots = Array.from(paginationContainer.children);

    function goToSlide(index) {
      if (index < 0) {
        currentIndex = totalSlides - 1;
      } else if (index >= totalSlides) {
        currentIndex = 0;
      } else {
        currentIndex = index;
      }

      sliderTrack.style.transition = "transform 0.4s ease-in-out";
      sliderTrack.style.transform = `translateX(-${currentIndex * 100}%)`;

      dots.forEach((dot, i) => {
        dot.classList.toggle("active", i === currentIndex);
      });
    }

    function startTimer() {
      stopTimer();
      autoSlideTimer = setInterval(() => {
        goToSlide(currentIndex + 1);
      }, 3000);
    }

    function stopTimer() {
      if (autoSlideTimer) clearInterval(autoSlideTimer);
    }

    function resetTimer() {
      stopTimer();
      startTimer();
    }

    if (prevBtn) {
      prevBtn.addEventListener("click", () => {
        goToSlide(currentIndex - 1);
        resetTimer();
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        goToSlide(currentIndex + 1);
        resetTimer();
      });
    }

    sliderWrapper.addEventListener("touchstart", (e) => {
      stopTimer();
      touchStartX = e.touches[0].clientX;
      touchCurrentX = touchStartX;
      isSwiping = true;
      sliderTrack.style.transition = "none";
    }, { passive: true });

    sliderWrapper.addEventListener("touchmove", (e) => {
      if (!isSwiping) return;
      touchCurrentX = e.touches[0].clientX;
      const diffX = touchCurrentX - touchStartX;
      const percentOffset = (diffX / sliderWrapper.offsetWidth) * 100;
      sliderTrack.style.transform = `translateX(${(-currentIndex * 100) + percentOffset}%)`;
    }, { passive: true });

    sliderWrapper.addEventListener("touchend", () => {
      if (!isSwiping) return;
      isSwiping = false;
      const diffX = touchCurrentX - touchStartX;

      if (diffX < -40) {
        goToSlide(currentIndex + 1);
      } else if (diffX > 40) {
        goToSlide(currentIndex - 1);
      } else {
        goToSlide(currentIndex);
      }
      startTimer();
    });

    startTimer();
  }

  // ==========================================
  // 3. SKELETON LOADING ANIMATION
  // ==========================================
  const cards = document.querySelectorAll(".card");
  if (cards.length > 0) {
    cards.forEach(card => card.classList.add("is-loading"));
    setTimeout(() => {
      cards.forEach(card => card.classList.remove("is-loading"));
    }, 2000); 
  }

  // ==========================================
  // 4. FLOATING ACTION BUTTON (FAB) LOGIC
  // ==========================================
  const fabMain = document.getElementById("fabMain");
  const fabContainer = document.getElementById("fabContainer");

  if (fabMain && fabContainer) {
    // जब बटन पर क्लिक हो
    fabMain.addEventListener("click", function (e) {
      e.preventDefault();
      e.stopPropagation(); 
      fabContainer.classList.toggle("active");
    });

    // जब पेज पर कहीं और क्लिक हो (तो FAB बंद हो जाए)
    document.addEventListener("click", function (e) {
      if (fabContainer.classList.contains("active") && !fabContainer.contains(e.target)) {
        fabContainer.classList.remove("active");
      }
    });
  }
});
// ==========================================
// 5. CLIENT REVIEWS AUTO SLIDER (FIXED)
// ==========================================
document.addEventListener("DOMContentLoaded", function () {
  const track = document.getElementById("reviewTrack");
  if (!track) return; 

  // नए क्लास नाम का इस्तेमाल किया है
  const cards = document.querySelectorAll(".dynamic-rev-card");
  let currentIndex = 0;
  const totalCards = cards.length;
  const intervalTime = 2000; // 2 सेकंड

  function showNextReview() {
    // पुराने एक्टिव कार्ड से क्लास हटाएं
    cards.forEach(card => card.classList.remove("active"));

    // अगला इंडेक्स निकालें
    currentIndex++;
    if (currentIndex >= totalCards) {
      currentIndex = 0; // वापस पहले कार्ड पर
    }

    // नए कार्ड को एक्टिव करें
    cards[currentIndex].classList.add("active");

    // स्लाइडर को मूव करें
    const cardWidth = cards[0].offsetWidth;
    const gap = 20; // CSS में दिया गया gap
    const isMobile = window.innerWidth <= 768;

    if (isMobile) {
      // मोबाइल पर 1 कार्ड
      track.style.transform = `translateX(-${currentIndex * (cardWidth + gap)}px)`;
    } else {
      // डेस्कटॉप पर 3 कार्ड
      if (currentIndex > totalCards - 3) {
         track.style.transform = `translateX(0px)`;
      } else {
         track.style.transform = `translateX(-${currentIndex * (cardWidth + gap)}px)`;
      }
    }
  }

  // हर 2 सेकंड में फंक्शन कॉल करें
  let sliderInterval = setInterval(showNextReview, intervalTime);

  // जब माउस कार्ड पर हो तो स्लाइडर रोक दें
  track.addEventListener("mouseenter", () => {
    clearInterval(sliderInterval);
  });

  // जब माउस हटे तो दोबारा चालू करें
  track.addEventListener("mouseleave", () => {
    sliderInterval = setInterval(showNextReview, intervalTime);
  });
});
// ==========================================
// 6. WHY CHOOSE US AUTO SLIDER
// ==========================================
document.addEventListener("DOMContentLoaded", function () {
  const whyUsTrack = document.getElementById("whyUsTrack");
  if (!whyUsTrack) return;

  const whyUsCards = document.querySelectorAll(".why-us-card");
  let whyUsIndex = 0;
  const whyUsTotal = whyUsCards.length;
  const intervalTime = 2500; // 2.5 सेकंड

  function slideWhyUs() {
    whyUsCards.forEach(card => card.classList.remove("active"));

    whyUsIndex++;
    if (whyUsIndex >= whyUsTotal) {
      whyUsIndex = 0;
    }

    whyUsCards[whyUsIndex].classList.add("active");

    const cardWidth = whyUsCards[0].offsetWidth;
    const gap = 20;
    const isMobile = window.innerWidth <= 768;

    if (isMobile) {
      whyUsTrack.style.transform = `translateX(-${whyUsIndex * (cardWidth + gap)}px)`;
    } else {
      if (whyUsIndex > whyUsTotal - 3) {
        whyUsTrack.style.transform = `translateX(0px)`;
      } else {
        whyUsTrack.style.transform = `translateX(-${whyUsIndex * (cardWidth + gap)}px)`;
      }
    }
  }

  let whyUsInterval = setInterval(slideWhyUs, intervalTime);

  // माउस ले जाने पर रोकें
  whyUsTrack.addEventListener("mouseenter", () => clearInterval(whyUsInterval));
  whyUsTrack.addEventListener("mouseleave", () => whyUsInterval = setInterval(slideWhyUs, intervalTime));
});