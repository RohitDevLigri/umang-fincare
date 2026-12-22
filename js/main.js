/* ==========================================================================
   UMANG FINCARE - COMPLETE JAVASCRIPT (NO DELETIONS, ALL FEATURES INTACT)
   ========================================================================== */

/* ==========================================
   1. HEADER & NAVIGATION LOGIC
   ========================================== */
document.addEventListener("DOMContentLoaded", function () {
  const siteHeader = document.getElementById("siteHeader");
  const hamburgerBtn = document.getElementById("hamburgerBtn");
  const primaryNav = document.getElementById("primaryNav");
  const dropdownItems = document.querySelectorAll(".nav-item.has-dropdown");

  function closeAllDropdowns(exceptItem) {
    dropdownItems.forEach(function (item) {
      if (item !== exceptItem) {
        item.classList.remove("accordion-open", "dropdown-open");
        const trigger = item.querySelector(".dropdown-trigger");
        if (trigger) trigger.setAttribute("aria-expanded", "false");
      }
    });
  }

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

  if (hamburgerBtn && primaryNav) {
    hamburgerBtn.addEventListener("click", function (event) {
      event.stopPropagation();
      const isOpen = primaryNav.classList.toggle("open");
      hamburgerBtn.classList.toggle("active", isOpen);
      hamburgerBtn.setAttribute("aria-expanded", isOpen ? "true" : "false");
      if (!isOpen) closeAllDropdowns(null);
    });
  }

  dropdownItems.forEach(function (item) {
    const trigger = item.querySelector(".dropdown-trigger");
    if (!trigger) return;

    trigger.addEventListener("click", function (event) {
      if (window.innerWidth <= 768) {
        event.preventDefault();
        const isAlreadyOpen = item.classList.contains("accordion-open");
        closeAllDropdowns(null);
        if (!isAlreadyOpen) {
          item.classList.add("accordion-open");
        }
      }
    });
  });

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

  window.addEventListener("scroll", function () {
    document.body.classList.add("is-scrolling");
    clearTimeout(window.scrollTimeout);
    window.scrollTimeout = setTimeout(function () {
      document.body.classList.remove("is-scrolling");
    }, 200);
  });
});

/* ==========================================
   2. MOBILE SLIDER LOGIC (HDFC STYLE)
   ========================================== */
document.addEventListener("DOMContentLoaded", function () {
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
});

/* ==========================================
   3. SKELETON LOADING ANIMATION
   ========================================== */
document.addEventListener("DOMContentLoaded", function () {
  const cards = Array.from(document.querySelectorAll(".card")).filter(function (card) {
    return !card.querySelector("form") && !card.classList.contains("calc-panel");
  });
  if (cards.length > 0) {
    cards.forEach(card => card.classList.add("is-loading"));
    setTimeout(() => {
      cards.forEach(card => card.classList.remove("is-loading"));
    }, 350); 
  }
});

/* ==========================================
   4. FLOATING ACTION BUTTON (FAB) LOGIC
   ========================================== */
document.addEventListener("DOMContentLoaded", function () {
  const fabMain = document.getElementById("fabMain");
  const fabContainer = document.getElementById("fabContainer");

  if (fabMain && fabContainer) {
    const botCharEl = document.getElementById("saathiBotCharacter");

    function syncFabState(isOpen) {
      if (botCharEl) {
        botCharEl.classList.toggle("is-hidden-for-fab", isOpen);
      }
    }

    fabMain.addEventListener("click", function (e) {
      e.preventDefault();
      e.stopPropagation();
      const willOpen = !fabContainer.classList.contains("active");
      fabContainer.classList.toggle("active");
      syncFabState(willOpen);
      if (willOpen) {
        const chatWin = document.getElementById("saathiChatWindow");
        if (chatWin && chatWin.classList.contains("active")) {
          chatWin.classList.remove("active");
        }
      }
    });

    document.addEventListener("click", function (e) {
      if (fabContainer.classList.contains("active") && !fabContainer.contains(e.target)) {
        fabContainer.classList.remove("active");
        syncFabState(false);
      }
    });
  }
});

/* ==========================================
   5. CLIENT REVIEWS AUTO SLIDER (TOUCH SWIPE + DOTS SYNC)
   ========================================== */
document.addEventListener("DOMContentLoaded", function () {
  const track = document.getElementById("reviewTrack");
  if (!track) return;

  const cards = document.querySelectorAll(".dynamic-rev-card");
  const dotsWrap = document.getElementById("reviewDots");
  const totalCards = cards.length;
  if (totalCards === 0) return;

  let currentIndex = 0;
  const intervalTime = 2600;
  let sliderInterval = null;
  let dots = [];

  function getMaxIndex() {
    const isMobile = window.innerWidth <= 768;
    return isMobile ? totalCards - 1 : Math.max(0, totalCards - 3);
  }

  function renderReviewSlide(idx) {
    const maxIdx = getMaxIndex();
    if (idx < 0) currentIndex = maxIdx;
    else if (idx > maxIdx) currentIndex = 0;
    else currentIndex = idx;

    cards.forEach((card) => card.classList.remove("active"));
    cards[currentIndex].classList.add("active");

    dots.forEach((dot, i) => {
      dot.classList.toggle("active", i === currentIndex);
    });

    const cardWidth = cards[0].offsetWidth;
    const gap = 20;
    track.style.transform = `translateX(-${currentIndex * (cardWidth + gap)}px)`;
  }

  if (dotsWrap) {
    dots = Array.from(cards).map((_, i) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "review-dot" + (i === 0 ? " active" : "");
      btn.setAttribute("aria-label", "View review " + (i + 1));
      btn.addEventListener("click", () => {
        renderReviewSlide(i);
        stopReviewsTimer();
        startReviewsTimer();
      });
      dotsWrap.appendChild(btn);
      return btn;
    });
  }

  function startReviewsTimer() {
    stopReviewsTimer();
    sliderInterval = setInterval(() => {
      renderReviewSlide(currentIndex + 1);
    }, intervalTime);
  }

  function stopReviewsTimer() {
    if (sliderInterval) {
      clearInterval(sliderInterval);
      sliderInterval = null;
    }
  }

  track.addEventListener("mouseenter", stopReviewsTimer);
  track.addEventListener("mouseleave", startReviewsTimer);

  // Touch Swipe Support (Mobile)
  let revStartX = 0;
  let revEndX = 0;
  track.addEventListener(
    "touchstart",
    (e) => {
      stopReviewsTimer();
      revStartX = e.touches[0].clientX;
      revEndX = revStartX;
    },
    { passive: true }
  );
  track.addEventListener(
    "touchmove",
    (e) => {
      revEndX = e.touches[0].clientX;
    },
    { passive: true }
  );
  track.addEventListener(
    "touchend",
    () => {
      const diff = revEndX - revStartX;
      if (diff < -40) renderReviewSlide(currentIndex + 1);
      else if (diff > 40) renderReviewSlide(currentIndex - 1);
      startReviewsTimer();
    },
    { passive: true }
  );

  startReviewsTimer();
});

/* ==========================================
   6. WHY CHOOSE US AUTO SLIDER
   ========================================== */
document.addEventListener("DOMContentLoaded", function () {
  const whyUsTrack = document.getElementById("whyUsTrack");
  if (!whyUsTrack) return;

  const whyUsCards = document.querySelectorAll(".why-us-card");
  let whyUsIndex = 0;
  const whyUsTotal = whyUsCards.length;
  const intervalTime = 2500; 

  function slideWhyUs() {
    if (whyUsTotal === 0) return;
    whyUsCards.forEach(card => card.classList.remove("active"));

    const isMobile = window.innerWidth <= 768;
    const maxDesktopIndex = Math.max(0, whyUsTotal - 3);

    whyUsIndex++;
    if (isMobile) {
      if (whyUsIndex >= whyUsTotal) {
        whyUsIndex = 0;
      }
    } else {
      if (whyUsIndex > maxDesktopIndex) {
        whyUsIndex = 0;
      }
    }

    whyUsCards[whyUsIndex].classList.add("active");

    const cardWidth = whyUsCards[0].offsetWidth;
    const gap = 20;

    whyUsTrack.style.transform = `translateX(-${whyUsIndex * (cardWidth + gap)}px)`;
  }

  let whyUsInterval = setInterval(slideWhyUs, intervalTime);

  whyUsTrack.addEventListener("mouseenter", () => clearInterval(whyUsInterval));
  whyUsTrack.addEventListener("mouseleave", () => whyUsInterval = setInterval(slideWhyUs, intervalTime));
});

/* ==========================================
   7. SAATHI BOT CHARACTER LOGIC
   ========================================== */
document.addEventListener("DOMContentLoaded", function () {
  const botChar  = document.getElementById("saathiBotCharacter");
  const bubble   = document.getElementById("saathiBubble");
  const chatWin  = document.getElementById("saathiChatWindow");
  if (!botChar || !chatWin) return;

  botChar.setAttribute("role", "button");
  botChar.setAttribute("tabindex", "0");
  botChar.setAttribute("aria-label", "Open Saathi AI Chat Assistant");

  function toggleSaathiChat(e) {
    if (e) e.stopPropagation();
    const isActive = chatWin.classList.contains("active");
    const fabContainer = document.getElementById("fabContainer");
    if (fabContainer) fabContainer.classList.remove("active");

    if (isActive) {
      chatWin.classList.remove("active");
      if (bubble) bubble.style.display = "block";
    } else {
      chatWin.classList.add("active");
      if (bubble) bubble.style.display = "none";
      const msgs = document.getElementById("saathiMessages");
      if (msgs && msgs.innerHTML.trim() === "") {
        addSaathiMessage("Namaste! Main Saathi AI hoon — Har Zarurat Mein Aapke Saath. Main aapki kaise madad kar sakta hoon aaj?", "bot");
      }
    }
    syncSaathiMobileTuck();
  }

  botChar.addEventListener("click", toggleSaathiChat);
  botChar.addEventListener("keydown", function (e) {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      toggleSaathiChat(e);
    }
  });

  document.addEventListener("click", function (event) {
    if (chatWin.classList.contains("active") &&
        !chatWin.contains(event.target) &&
        !botChar.contains(event.target)) {
      chatWin.classList.remove("active");
      if (bubble) bubble.style.display = "block";
    }
  });

  const closeBtn = document.getElementById("saathiCloseBtn");
  if (closeBtn) {
    closeBtn.addEventListener("click", function () {
      chatWin.classList.remove("active");
      if (bubble) bubble.style.display = "block";
    });
  }

  setTimeout(function () {
    if (bubble && bubble.style.display !== "none") bubble.textContent = "Kuch puchna hai? 🙋";
  }, 8000);

  // Tuck mobile speech bubble cleanly during scroll so card text/buttons stay unobstructed
  function syncSaathiMobileTuck() {
    if (!window.matchMedia("(max-width: 768px)").matches) {
      botChar.classList.remove("is-bubble-tucked");
      return;
    }
    if (window.scrollY > 140 || chatWin.classList.contains("active")) {
      botChar.classList.add("is-bubble-tucked");
    } else {
      botChar.classList.remove("is-bubble-tucked");
    }
  }

  window.addEventListener("scroll", syncSaathiMobileTuck, { passive: true });
  window.addEventListener("resize", syncSaathiMobileTuck, { passive: true });
  syncSaathiMobileTuck();
});

/* ==========================================
   8. SAATHI AI FAQ DATA (FLAT ARRAY - FIXED)
   ========================================== */
const faqData = [
  { "keywords": ["hello","hi","namaste","hey","saathi","help","नमस्ते","हैलो","साथी","मदद","सहायता"],
    "answer_en": "Namaste! Main Saathi AI hoon, Umang FinCare ka aapka apna financial assistant. Main aapko Home Loan, Personal Loan, Vehicle Loan aur Two/Four-Wheeler Insurance ki har zarurat mein guide kar sakta hoon. Bataiye, aaj hum aapki kya madad karein?",
    "answer_hi": "नमस्ते! मैं साथी AI हूँ, उमंग फिनकेयर का आपका अपना फाइनेंशियल असिस्टेंट। मैं आपको होम लोन, पर्सनल लोन, व्हीकल लोन और टू/फोर-व्हीलर इंश्योरेंस की हर ज़रूरत में गाइड कर सकता हूँ। बताइए, आज हम आपकी क्या मदद करें?" },
  { "keywords": ["umang fincare","about company","kya karte ho","facilitator","service","उमंग फिनकेयर","कंपनी के बारे में","क्या करते हो","सर्विस"],
    "answer_en": "Umang FinCare ek trusted pan-India loan aur insurance facilitator hai—Har Zarurat Mein Aapke Saath! Hum aapko India ke top banks aur insurers ke best offers compare karke dilate hain, wo bhi bina kisi hidden charge ya tension ke.",
    "answer_hi": "उमंग फिनकेयर एक भरोसेमंद पैन-इंडिया लोन और इंश्योरेंस फैसिलिटेटर है—हर ज़रूरत में आपके साथ! हम आपको भारत के टॉप बैंक्स और इंश्योरेंस कंपनियों के बेस्ट ऑफर्स कम्पेयर करके दिलाते हैं, वह भी बिना किसी छिपे हुए चार्ज या टेंशन के।" },
  { "keywords": ["contact","phone","call","whatsapp","number","baat karni hai","संपर्क","फोन","कॉल","व्हाट्सएप","नंबर","बात करनी है"],
    "answer_en": "Aap humein seedha +91 94138 34194 par call ya WhatsApp kar sakte hain, ya phir Umangfincare@zohomail.in par email bhej sakte hain. Humari team 24 ghante ke andar aapse zaroor connect karegi!",
    "answer_hi": "आप हमें सीधा +91 94138 34194 पर कॉल या व्हाट्सएप कर सकते हैं, या फिर Umangfincare@zohomail.in पर ईमेल भेज सकते हैं। हमारी टीम 24 घंटे के अंदर आपसे ज़रूर संपर्क करेगी!" },
  { "keywords": ["service area","location","city","all india","kahan service hai","सर्विस एरिया","लोकेशन","शहर","पूरे भारत में","कहाँ सर्विस है"],
    "answer_en": "Koi tension nahi! Humari loan aur insurance facilitation services All India available hain. Aap Bharat ke kisi bhi shehar ya gaon se humare saath apply kar sakte hain.",
    "answer_hi": "कोई टेंशन नहीं! हमारी लोन और इंश्योरेंस फैसिलिटेशन सेवाएं पूरे भारत (All India) में उपलब्ध हैं। आप भारत के किसी भी शहर या गाँव से हमारे साथ आवेदन कर सकते हैं।" },
  { "keywords": ["fees","charges","commission","consultation fee","paise lagte hain","फीस","चार्ज","कमीशन","पैसे लगते हैं","शुल्क"],
    "answer_en": "Bilkul nahi! Humari consultation aur comparison guidance aapke liye 100% free aur transparent hai. Aapko sirf wahi charges dene hote hain jo bank ya insurer ke official rules mein hote hain.",
    "answer_hi": "बिल्कुल नहीं! हमारी सलाह और तुलना (comparison) की सुविधा आपके लिए 100% निःशुल्क और पारदर्शी है। आपको केवल वही शुल्क देने होते हैं जो बैंक या इंश्योरेंस कंपनी के आधिकारिक नियमों में होते हैं।" },
  { "keywords": ["home loan","ghar ka loan","housing loan","apply home loan","होम लोन","घर का लोन","हाउसिंग लोन","मकान का लोन"],
    "answer_en": "Home loan apply karna bahut aasan hai! Aap humein apni basic details aur property budget batayein, humari team top banks ke best offers compare karke aapse connect karegi aur documents bhi manage karwa degi.",
    "answer_hi": "होम लोन के लिए आवेदन करना बहुत आसान है! आप हमें अपनी बेसिक डिटेल्स और प्रॉपर्टी का बजट बताएं, हमारी टीम टॉप बैंक्स के बेस्ट ऑफर्स कम्पेयर करके आपसे कनेक्ट करेगी और डॉक्यूमेंट्स भी मैनेज करवा देगी।" },
  { "keywords": ["home loan interest","housing loan rate","ghar loan byaaj","home rate","होम लोन ब्याज","घर लोन ब्याज दर","हाउसिंग लोन रेट"],
    "answer_en": "Home loan ka indicative interest rate roughly 8.5% se 10% p.a. ke beech rehta hai, jo aapke CIBIL score aur bank par depend karta hai. Hum aapko sabse kam rate wale lender se match karne mein madad karenge.",
    "answer_hi": "होम लोन की सांकेतिक ब्याज दर लगभग 8.5% से 10% प्रति वर्ष के बीच रहती है, जो आपके सिबिल स्कोर और बैंक पर निर्भर करती है। हम आपको सबसे कम ब्याज दर वाले बैंक से जोड़ने में मदद करेंगे।" },
  { "keywords": ["home loan tenure","kitne saal","home loan duration","repayment period","होम लोन अवधि","कितने साल","लोन कितने समय"],
    "answer_en": "Aap home loan ko 30 saal tak ke lambe tenure ke liye le sakte hain, taaki aapki monthly EMI bilkul light aur budget-friendly rahe.",
    "answer_hi": "आप होम लोन को 30 साल तक की लंबी अवधि के लिए ले सकते हैं, ताकि आपकी मासिक ईएमआई (EMI) बिल्कुल हल्की और बजट के अनुकूल रहे।" },
  { "keywords": ["home loan documents","ghar loan papers","housing documents","kagaz","होम लोन डॉक्यूमेंट्स","घर लोन कागज़ात","दस्तावेज़"],
    "answer_en": "Aapko PAN Card, Aadhaar Card, pichhle 6 mahine ka bank statement, salary slips/ITR, aur property ke title documents chahiye honge. Koi tension nahi, humari team poori checklist verify karwa degi.",
    "answer_hi": "आपको पैन कार्ड, आधार कार्ड, पिछले 6 महीने का बैंक स्टेटमेंट, सैलरी स्लिप/आईटीआर (ITR), और प्रॉपर्टी के टाइटल डॉक्यूमेंट्स चाहिए होंगे। कोई टेंशन नहीं, हमारी टीम पूरी चेकलिस्ट वेरिफाई करवा देगी।" },
  { "keywords": ["home loan down payment","ltv","kitna loan milega","property value","डाउन पेमेंट","कितना लोन मिलेगा","प्रॉपर्टी वैल्यू"],
    "answer_en": "Banks normally property ki registered value ka 75% se 90% tak loan fund karte hain, baaki 10% se 25% aapko down payment ke roop mein dena hota hai.",
    "answer_hi": "बैंक आमतौर पर प्रॉपर्टी की रजिस्टर्ड वैल्यू का 75% से 90% तक लोन फंड करते हैं, बाकी 10% से 25% आपको डाउन पेमेंट के रूप में देना होता है।" },
  { "keywords": ["home loan balance transfer","bt","loan shift","kam interest","होम लोन बैलेंस ट्रांसफर","लोन शिफ्ट","कम ब्याज"],
    "answer_en": "Ji haan! Home Loan Balance Transfer se aap apna chal raha loan kam interest rate wale bank mein shift kar sakte hain aur apni EMI bacha sakte hain. Iske saath Top-Up loan ka option bhi mil jata hai.",
    "answer_hi": "जी हाँ! होम लोन बैलेंस ट्रांसफर के ज़रिए आप अपना चल रहा लोन कम ब्याज दर वाले बैंक में शिफ्ट कर सकते हैं और अपनी ईएमआई बचा सकते हैं। इसके साथ टॉप-अप लोन का विकल्प भी मिल जाता है।" },
  { "keywords": ["home loan top up","extra loan on home","topup housing","होम लोन टॉप अप","अतिरिक्त लोन","टॉप-अप लोन"],
    "answer_en": "Agar aapka home loan pehle se chal raha hai aur aapko ghar ke renovation ya personal kaam ke liye extra paise chahiye, toh aap saste home loan rate par Top-Up loan le sakte hain.",
    "answer_hi": "अगर आपका होम लोन पहले से चल रहा है और आपको घर के रेनोवेशन या निजी काम के लिए अतिरिक्त पैसों की ज़रूरत है, तो आप सस्ते होम लोन रेट पर टॉप-अप लोन ले सकते हैं।" },
  { "keywords": ["plot loan","zameen ka loan","land loan","construction loan","प्लॉट लोन","ज़मीन का लोन","निर्माण लोन","कंस्ट्रक्शन लोन"],
    "answer_en": "Bilkul! Hum Plot Loans aur Home Construction/Extension Loans dono mein help karte hain. Aap residential plot kharidne aur us par ghar banane ke liye aasani se loan le sakte hain.",
    "answer_hi": "बिल्कुल! हम प्लॉट लोन और होम कंस्ट्रक्शन/एक्सटेंशन लोन दोनों में मदद करते हैं। आप आवासीय प्लॉट खरीदने और उस पर घर बनाने के लिए आसानी से लोन ले सकते हैं।" },
  { "keywords": ["home renovation loan","ghar repair","interior loan","house renovation","घर की मरम्मत","रेनोवेशन लोन","इंटीरियर लोन"],
    "answer_en": "Haan ji! Ghar ki marammat, painting, flooring ya interior makeover ke liye aap House Renovation Loan le sakte hain, wo bhi kam interest rates par.",
    "answer_hi": "हाँ जी! घर की मरम्मत, पेंटिंग, फ्लोरिंग या इंटीरियर मेकओवर के लिए आप हाउस रेनोवेशन लोन ले सकते हैं, वह भी कम ब्याज दरों पर।" },
  { "keywords": ["home loan tax benefit","80c","24b","tax saving","टैक्स छूट","टैक्स बेनिफिट","इनकम टैक्स"],
    "answer_en": "Ji haan, Income Tax Act ke Section 80C ke tehat principal repayment par ₹1.5 lakh tak aur Section 24(b) ke tehat interest par ₹2 lakh tak ki tax chhoot milti hai.",
    "answer_hi": "जी हाँ, इनकम टैक्स एक्ट के सेक्शन 80C के तहत मूलधन (principal) के भुगतान पर ₹1.5 लाख तक और सेक्शन 24(b) के तहत ब्याज पर ₹2 लाख तक की टैक्स छूट मिलती है।" },
  { "keywords": ["co-applicant","joint home loan","wife ke saath","eligibility badhana","को-एप्लिकेंट","जॉइंट होम लोन","पात्रता बढ़ाना"],
    "answer_en": "Bilkul! Apne spouse, parents ya earning family member ko co-applicant banakar aap apni home loan eligibility badha sakte hain aur zyada loan amount paa sakte hain.",
    "answer_hi": "बिल्कुल! अपने जीवनसाथी, माता-पिता या कमाने वाले परिवार के सदस्य को को-एप्लिकेंट बनाकर आप अपनी होम लोन पात्रता बढ़ा सकते हैं और अधिक लोन राशि प्राप्त कर सकते हैं।" },
  { "keywords": ["home loan prepayment","foreclosure","jaldi band karna","penalty","प्रीपेमेंट","फोरक्लोज़र","जल्दी बंद करना","जुर्माना"],
    "answer_en": "Nahi! RBI ke rules ke mutabik, individual borrowers ke floating-rate home loan par part-prepayment ya foreclosure karne par koi penalty nahi lagti.",
    "answer_hi": "नहीं! आरबीआई (RBI) के नियमों के मुताबिक, व्यक्तिगत उधारकर्ताओं के फ्लोटिंग-रेट होम लोन पर आंशिक भुगतान (part-prepayment) या लोन समय से पहले बंद करने पर कोई जुर्माना नहीं लगता।" },
  { "keywords": ["home loan approval time","kitna time lagega","sanction time","होम लोन अप्रूवल समय","कितना समय लगेगा","मंजूरी समय"],
    "answer_en": "Documents complete hone par home loan sanction normally 5 se 10 working days mein ho jata hai, jisme legal aur technical property verification bhi shamil hai.",
    "answer_hi": "दस्तावेज़ पूरे होने पर होम लोन की मंजूरी आमतौर पर 5 से 10 कार्यदिवसों में हो जाती है, जिसमें प्रॉपर्टी का कानूनी और तकनीकी सत्यापन भी शामिल है।" },
  { "keywords": ["rural housing","gaon mein ghar","semi urban home loan","गाँव में घर","ग्रामीण आवास लोन"],
    "answer_en": "Haan, hum Rural Housing Loans ke liye bhi top HFCs aur banks se connect karate hain, bas property ke legal documents aur panchayat/municipal approval clear hone chahiye.",
    "answer_hi": "हाँ, हम ग्रामीण आवास लोन (Rural Housing Loans) के लिए भी प्रमुख हाउसिंग फाइनेंस कंपनियों और बैंकों से जोड़ते हैं, बस प्रॉपर्टी के कानूनी दस्तावेज़ और पंचायत/नगरपालिका की मंजूरी स्पष्ट होनी चाहिए।" },
  { "keywords": ["pre verified property","approved project","builder flat","प्री-वेरिफाइड प्रॉपर्टी","अप्रूव्ड प्रोजेक्ट","बिल्डर फ्लैट"],
    "answer_en": "Pre-verified projects mein bank pehle hi legal checks kar chuka hota hai, isliye aapka home loan bahut fast approve hota hai aur paperwork bhi kam lagta hai.",
    "answer_hi": "प्री-वेरिफाइड प्रोजेक्ट्स में बैंक पहले ही कानूनी जांच कर चुका होता है, इसलिए आपका होम लोन बहुत तेज़ी से मंजूर होता है और कागज़ी कार्रवाई भी कम लगती है।" },
  { "keywords": ["personal loan","pl","urgent cash","unsecured loan","turant loan","पर्सनल लोन","तुरंत लोन","व्यक्तिगत ऋण","अर्जेंट कैश"],
    "answer_en": "Personal Loan ek 100% collateral-free loan hai jiske liye aapko kuch bhi girvi rakhne ki zarurat nahi hai. Aap ise shaadi, medical emergency, travel, ya kisi bhi personal zarurat ke liye turant use kar sakte hain.",
    "answer_hi": "पर्सनल लोन एक 100% बिना गारंटी (collateral-free) वाला लोन है जिसके लिए आपको कुछ भी गिरवी रखने की ज़रूरत नहीं है। आप इसे शादी, मेडिकल इमरजेंसी, यात्रा या किसी भी निजी ज़रूरत के लिए तुरंत उपयोग कर सकते हैं।" },
  { "keywords": ["personal loan interest","pl rate","personal byaaj","पर्सनल लोन ब्याज","पर्सनल लोन रेट"],
    "answer_en": "Personal loan ka interest rate bank aur aapki profile par depend karta hai, jo roughly 10.5% se 18% p.a. ke beech hota hai. Hum aapko sabse best rate wale bank se match karke denge.",
    "answer_hi": "पर्सनल लोन की ब्याज दर बैंक और आपकी प्रोफाइल पर निर्भर करती है, जो लगभग 10.5% से 18% प्रति वर्ष के बीच होती है। हम आपको सबसे बेहतर ब्याज दर वाले बैंक से मैच करके देंगे।" },
  { "keywords": ["personal loan amount","kitna personal loan","maximum pl","कितना पर्सनल लोन","अधिकतम लोन राशि"],
    "answer_en": "Aap apni monthly income aur CIBIL score ke hisaab se ₹50,000 se lekar ₹40 lakh (aur select cases mein ₹1 crore tak) ka personal loan le sakte hain.",
    "answer_hi": "आप अपनी मासिक आय और सिबिल स्कोर के हिसाब से ₹50,000 से लेकर ₹40 लाख (और चुनिंदा मामलों में ₹1 करोड़ तक) का पर्सनल लोन ले सकते हैं।" },
  { "keywords": ["personal loan tenure","pl duration","kitne mahine","पर्सनल लोन अवधि","कितने महीने"],
    "answer_en": "Aap personal loan ko 1 saal (12 mahine) se lekar 5 saal (60 mahine) tak ke flexible tenure mein chuka sakte hain.",
    "answer_hi": "आप पर्सनल लोन को 1 साल (12 महीने) से लेकर 5 साल (60 महीने) तक की सुविधाजनक अवधि में चुका सकते हैं।" },
  { "keywords": ["personal loan documents","pl papers","salary slip","पर्सनल लोन डॉक्यूमेंट्स","सैलरी स्लिप","कागज़ात"],
    "answer_en": "Bas basic KYC (PAN + Aadhaar), pichhle 3 mahine ki salary slips, aur 3-6 mahine ka bank statement chahiye hota hai. Digital process se kaam bahut fast ho jata hai!",
    "answer_hi": "बस बेसिक केवाईसी (पैन + आधार), पिछले 3 महीने की सैलरी स्लिप और 3-6 महीने का बैंक स्टेटमेंट चाहिए होता है। डिजिटल प्रक्रिया से काम बहुत तेज़ हो जाता है!" },
  { "keywords": ["personal loan approval","kitni der mein","fast disbursal","instant loan","कितनी देर में","तुरंत अप्रूवल"],
    "answer_en": "Agar aapke documents aur CIBIL score strong hain, toh digital KYC ke zariye 24 se 48 ghante mein loan approve hokar aapke bank account mein credit ho sakta hai.",
    "answer_hi": "अगर आपके दस्तावेज़ और सिबिल स्कोर मजबूत हैं, तो डिजिटल केवाईसी के ज़रिए 24 से 48 घंटे में लोन मंजूर होकर आपके बैंक खाते में जमा हो सकता है।" },
  { "keywords": ["marriage loan","shaadi ka loan","wedding loan","शादी का लोन","विवाह ऋण"],
    "answer_en": "Bilkul! Hum Marriage Loan ke liye best personal loan offers dilate hain taaki aap bina apni savings tode dhoom-dhaam se shaadi ki taiyari kar sakein.",
    "answer_hi": "बिल्कुल! हम शादी के खर्चों के लिए बेस्ट पर्सनल लोन ऑफर्स दिलाते हैं ताकि आप बिना अपनी बचत तोड़े धूमधाम से शादी की तैयारी कर सकें।" },
  { "keywords": ["medical loan","hospital","emergency loan","ilaj","मेडिकल लोन","अस्पताल","इलाज के लिए लोन","इमरजेंसी लोन"],
    "answer_en": "Ji haan, medical emergency mein hum priority par fast-track personal loan process karate hain taaki aapko kam se kam samay mein funds mil sakein.",
    "answer_hi": "जी हाँ, मेडिकल इमरजेंसी में हम प्राथमिकता के आधार पर फास्ट-ट्रैक पर्सनल लोन प्रोसेस कराते हैं ताकि आपको कम से कम समय में पैसे मिल सकें।" },
  { "keywords": ["salary overdraft","salary plus","overdraft facility","सैलरी ओवरड्राफ्ट","ओवरड्राफ्ट सुविधा"],
    "answer_en": "Salary Plus Overdraft ek revolving credit limit hai jo aapki salary se link hoti hai. Isme aapko interest sirf utne hi paise par dena hota hai jitna aap withdraw karke use karte hain.",
    "answer_hi": "सैलरी प्लस ओवरड्राफ्ट एक रिवॉल्विंग क्रेडिट लिमिट है जो आपकी सैलरी से जुड़ी होती है। इसमें आपको ब्याज केवल उतने ही पैसों पर देना होता है जितना आप निकालकर उपयोग करते हैं।" },
  { "keywords": ["personal loan top up","existing pl","aur loan chahiye","पर्सनल लोन टॉप अप","और लोन चाहिए"],
    "answer_en": "Haan! Agar aapne pichhle 6-12 mahine se apni EMIs time par bhari hain, toh aapko bina zyada paperwork ke Personal Loan Top-Up mil sakta hai.",
    "answer_hi": "हाँ! अगर आपने पिछले 6-12 महीनों से अपनी ईएमआई समय पर भरी हैं, तो आपको बिना ज़्यादा कागज़ी कार्रवाई के पर्सनल लोन टॉप-अप मिल सकता है।" },
  { "keywords": ["vehicle loan","auto loan","gadi ka loan","car bike loan","व्हीकल लोन","गाड़ी का लोन","वाहन ऋण"],
    "answer_en": "Hum New Car Loan, Pre-Owned (Used) Car Loan, EV Car & Bike Loan, Two-Wheeler Loan, aur Super Bike Loan sabhi ke liye top banks se best financing dilate hain.",
    "answer_hi": "हम नई कार लोन, पुरानी (यूज़्ड) कार लोन, इलेक्ट्रिक कार और बाइक लोन, टू-व्हीलर लोन और सुपर बाइक लोन सभी के लिए टॉप बैंक्स से बेस्ट फाइनेंसिंग दिलाते हैं।" },
  { "keywords": ["car loan","new car loan","gadi kharidni hai","four wheeler loan","कार लोन","नई कार लोन","गाड़ी खरीदनी है"],
    "answer_en": "New Car Loan mein select models aur strong credit profile par aapko car ki on-road price ka 90% se 100% tak funding mil sakti hai, wo bhi 7 se 8 saal ke tenure ke saath.",
    "answer_hi": "नई कार लोन में चुनिंदा मॉडल्स और मजबूत क्रेडिट प्रोफाइल पर आपको कार की ऑन-रोड कीमत का 90% से 100% तक फंडिंग मिल सकती है, वह भी 7 से 8 साल की अवधि के साथ।" },
  { "keywords": ["car loan interest","auto loan rate","car byaaj","कार लोन ब्याज","ऑटो लोन रेट"],
    "answer_en": "New Car Loan ka interest rate roughly 8.25% se 12% p.a. ke aas-paas shuru hota hai, jabki pre-owned car loan thoda sa upar rehta hai.",
    "answer_hi": "नई कार लोन की ब्याज दर लगभग 8.25% से 12% प्रति वर्ष के आसपास शुरू होती है, जबकि पुरानी कार के लोन की दर थोड़ी अधिक रहती है।" },
  { "keywords": ["used car loan","pre owned car","second hand car loan","purani car","पुरानी कार लोन","सेकंड हैंड कार लोन"],
    "answer_en": "Ji haan! Certified pre-owned cars ke liye hum quick valuation, RC transfer guidance aur affordable EMIs ke saath Used Car Loan arrange karwate hain.",
    "answer_hi": "जी हाँ! सर्टिफाइड पुरानी कारों के लिए हम त्वरित मूल्यांकन (valuation), आरसी ट्रांसफर गाइडेंस और किफायती ईएमआई के साथ यूज़्ड कार लोन की व्यवस्था करवाते हैं।" },
  { "keywords": ["loan against car","car par loan","existing car loan","कार पर लोन","अपनी कार पर लोन"],
    "answer_en": "Bilkul! Agar aapki car loan-free hai, toh aap Loan Against Car lekar urgent funds paa sakte hain aur apni car bhi pehle ki tarah chalate reh sakte hain.",
    "answer_hi": "बिल्कुल! अगर आपकी कार लोन-फ्री है, तो आप कार पर लोन (Loan Against Car) लेकर तुरंत पैसे प्राप्त कर सकते हैं और अपनी कार भी पहले की तरह चलाते रह सकते हैं।" },
  { "keywords": ["two wheeler loan","bike loan","scooter loan","scooty loan","बाइक लोन","टू व्हीलर लोन","स्कूटर लोन","स्कूटी लोन"],
    "answer_en": "Apni pasandida bike ya scooter ke liye bas PAN, Aadhaar, bank statement aur dealer quotation share karein. Hum low down-payment aur aasan EMIs mein turant approval dilwa denge.",
    "answer_hi": "अपनी पसंदीदा बाइक या स्कूटर के लिए बस पैन, आधार, बैंक स्टेटमेंट और डीलर कोटेशन शेयर करें। हम कम डाउन-पेमेंट और आसान ईएमआई में तुरंत मंजूरी दिलवा देंगे।" },
  { "keywords": ["super bike loan","sports bike","heavy bike loan","सुपर बाइक लोन","स्पोर्ट्स बाइक लोन"],
    "answer_en": "Haan! High-capacity sports bikes aur premium cruisers ke liye hum specialized Super Bike Loans dilate hain, jisme high loan amount aur flexible tenure milta hai.",
    "answer_hi": "हाँ! हाई-कैपेसिटी स्पोर्ट्स बाइक्स और प्रीमियम क्रूज़र बाइक्स के लिए हम विशेष सुपर बाइक लोन दिलाते हैं, जिसमें अधिक लोन राशि और सुविधाजनक अवधि मिलती है।" },
  { "keywords": ["ev loan","electric car","electric bike","ev bike loan","इलेक्ट्रिक वाहन लोन","इलेक्ट्रिक कार","इलेक्ट्रिक बाइक"],
    "answer_en": "Ji haan! Electric cars aur EV scooters/bikes ke liye kai banks green-mobility offer ke tehat preferential interest rates aur fast approvals dete hain.",
    "answer_hi": "जी हाँ! इलेक्ट्रिक कारों और ईवी स्कूटर/बाइक्स के लिए कई बैंक ग्रीन-मोबिलिटी ऑफर के तहत रियायती ब्याज दरें और तेज़ मंजूरी देते हैं।" },
  { "keywords": ["vehicle loan documents","car loan papers","bike loan documents","गाड़ी लोन के कागज़","व्हीकल लोन डॉक्यूमेंट्स"],
    "answer_en": "Aapko KYC (PAN + Aadhaar), address proof, 3 mahine ki salary slips ya 2 saal ka ITR, 6 mahine ka bank statement, aur dealer ka proforma invoice chahiye hoga.",
    "answer_hi": "आपको केवाईसी (पैन + आधार), पते का प्रमाण, 3 महीने की सैलरी स्लिप या 2 साल का आईटीआर, 6 महीने का बैंक स्टेटमेंट और डीलर का प्रोफार्मा इनवॉइस चाहिए होगा।" },
  { "keywords": ["delivery order","do","showroom payment","car delivery","डिलीवरी ऑर्डर","शोरूम पेमेंट","गाड़ी की डिलीवरी"],
    "answer_en": "Loan approve hote hi bank dealer ko ek official Delivery Order (DO) issue karta hai aur loan amount seedha showroom ke account mein transfer kar deta hai, taaki aap apni gadi ghar la sakein.",
    "answer_hi": "लोन मंजूर होते ही बैंक डीलर को एक आधिकारिक डिलीवरी ऑर्डर (DO) जारी करता है और लोन की राशि सीधे शोरूम के खाते में ट्रांसफर कर देता है, ताकि आप अपनी गाड़ी घर ला सकें।" },
  { "keywords": ["business loan","vyapar loan","dukan loan","self employed loan","बिज़नेस लोन","व्यापार लोन","दुकान के लिए लोन"],
    "answer_en": "Bilkul! Vyapari, shopkeepers, traders aur MSMEs bina kuch girvi rakhe Business Loan le sakte hain. Hum aapke business turnover aur ITR ke hisaab se best lender match karte hain.",
    "answer_hi": "बिल्कुल! व्यापारी, दुकानदार, ट्रेडर्स और एमएसएमई (MSMEs) बिना कुछ गिरवी रखे बिज़नेस लोन ले सकते हैं। हम आपके व्यापार के टर्नओवर और आईटीआर के हिसाब से सबसे बेहतर बैंक या एनबीएफसी से मैच कराते हैं।" },
  { "keywords": ["business loan documents","udyam","gst","itr","बिज़नेस लोन डॉक्यूमेंट्स","उद्यम","जीएसटी"],
    "answer_en": "PAN, Aadhaar, business registration proof (GST, Udyam ya Shop Act), pichhle 2 saal ka ITR, aur 6-12 mahine ka current/savings bank statement zaroori hota hai.",
    "answer_hi": "पैन, आधार, बिज़नेस रजिस्ट्रेशन प्रमाण (जीएसटी, उद्यम या शॉप एक्ट), पिछले 2 साल का आईटीआर और 6-12 महीने का करंट/सेविंग्स बैंक स्टेटमेंट ज़रूरी होता है।" },
  { "keywords": ["doctor loan","clinic loan","medical practitioner","डॉक्टर लोन","क्लिनिक लोन"],
    "answer_en": "Ji haan! MBBS, BDS, MD, MS aur qualified doctors ke liye customized Doctor Loans milte hain, jisme bina collateral ke high loan amount aur kam interest rate milta hai.",
    "answer_hi": "जी हाँ! एमबीबीएस (MBBS), बीडीएस (BDS), एमडी, एमएस और योग्य डॉक्टरों के लिए कस्टमाइज्ड डॉक्टर लोन मिलते हैं, जिसमें बिना गारंटी के अधिक लोन राशि और कम ब्याज दर मिलती है।" },
  { "keywords": ["giga loan","gig worker","delivery partner","driver loan","गीगा लोन","डिलीवरी पार्टनर","ड्राइवर लोन"],
    "answer_en": "GIGA Auto, GIGA Two-Wheeler aur GIGA Gold Loans khaas taur par independent earners, drivers aur delivery partners ke liye banaye gaye hain jisme income assessment bahut simple hota hai.",
    "answer_hi": "गीगा ऑटो, गीगा टू-व्हीलर और गीगा गोल्ड लोन खास तौर पर स्वतंत्र रूप से काम करने वालों, ड्राइवरों और डिलीवरी पार्टनर्स के लिए बनाए गए हैं जिसमें आय का आकलन बहुत सरल होता है।" },
  { "keywords": ["loan against property","lap","mortgage loan","property par loan","प्रॉपर्टी पर लोन","मॉर्गेज लोन","संपत्ति पर ऋण"],
    "answer_en": "Apni residential ya commercial property ko mortgage rakh kar aap business expansion, education ya bade kharchon ke liye kam interest rate par high-value Loan Against Property le sakte hain.",
    "answer_hi": "अपनी आवासीय या व्यावसायिक प्रॉपर्टी को गिरवी रखकर आप बिज़नेस विस्तार, शिक्षा या बड़े खर्चों के लिए कम ब्याज दर पर अधिक राशि का लोन अगेंस्ट प्रॉपर्टी ले सकते हैं।" },
  { "keywords": ["gold loan","sona loan","jewellery loan","gold top up","गोल्ड लोन","सोने पर लोन","गहनों पर लोन"],
    "answer_en": "Gold Loan sabse fast loan hai! Apne ghar ke gold ornaments ya coins par aap minimal KYC ke saath same-day disbursal aur safe bank locker custody paa sakte hain.",
    "answer_hi": "गोल्ड लोन सबसे तेज़ लोन है! अपने घर के सोने के गहनों या सिक्कों पर आप न्यूनतम केवाईसी के साथ उसी दिन लोन राशि और सुरक्षित बैंक लॉकर की सुविधा प्राप्त कर सकते हैं।" },
  { "keywords": ["loan against securities","las","shares loan","mutual fund loan","शेयर पर लोन","म्यूचुअल फंड लोन"],
    "answer_en": "Haan! Digital Loan Against Mutual Funds aur Loan Against Securities ke zariye aap apne investments ko beche bina un par instant overdraft limit paa sakte hain.",
    "answer_hi": "हाँ! डिजिटल लोन अगेंस्ट म्यूचुअल फंड्स और लोन अगेंस्ट सिक्योरिटीज़ के ज़रिए आप अपने निवेश को बेचे बिना उन पर तुरंत ओवरड्राफ्ट लिमिट प्राप्त कर सकते हैं।" },
  { "keywords": ["loan on credit card","credit card loan","card emi","क्रेडिट कार्ड पर लोन","कार्ड ईएमआई"],
    "answer_en": "Agar aapke paas active credit card hai, toh aap apni card limit ke against pre-approved instant loan le sakte hain, wo bhi bina kisi naye document ke.",
    "answer_hi": "अगर आपके पास सक्रिय क्रेडिट कार्ड है, तो आप अपनी कार्ड लिमिट के आधार पर प्री-अप्रूव्ड इंस्टेंट लोन ले सकते हैं, वह भी बिना किसी नए दस्तावेज़ के।" },
  { "keywords": ["education loan","padhai ka loan","student loan","abroad study","एजुकेशन लोन","पढ़ाई का लोन","छात्र ऋण"],
    "answer_en": "Bilkul! India ya videsh mein higher education ke liye tuition fees, hostel aur travel expenses cover karne ke liye hum best Education Loan options compare karwate hain.",
    "answer_hi": "बिल्कुल! भारत या विदेश में उच्च शिक्षा के लिए ट्यूशन फीस, हॉस्टल और यात्रा खर्चों को कवर करने के लिए हम बेस्ट एजुकेशन लोन विकल्पों की तुलना करवाते हैं।" },
  { "keywords": ["cibil score","credit score","low cibil","kam cibil","सिबिल स्कोर","क्रेडिट स्कोर","कम सिबिल"],
    "answer_en": "750 ya usse upar ka CIBIL score best maana jata hai aur isse sasta interest rate milta hai. Agar aapka score thoda kam hai, toh bhi tension mat lijiye—humari team aapke liye suitable NBFCs ya secured options check karegi.",
    "answer_hi": "750 या उससे ऊपर का सिबिल स्कोर सबसे अच्छा माना जाता है और इससे सस्ती ब्याज दर मिलती है। अगर आपका स्कोर थोड़ा कम है, तो भी टेंशन मत लीजिए—हमारी टीम आपके लिए उपयुक्त एनबीएफसी या सिक्योर्ड विकल्पों की जांच करेगी।" },
  { "keywords": ["no income proof","bina itr","cash salary","without salary slip","बिना आईटीआर","बिना सैलरी स्लिप","इनकम प्रूफ नहीं है"],
    "answer_en": "Bina formal income proof ke unsecured loan milna mushkil hota hai, lekin aap Gold Loan, Loan Against Property, ya banking surrogate programs ke zariye loan le sakte hain. Humari team aapko sahi rasta batayegi.",
    "answer_hi": "बिना औपचारिक आय प्रमाण (income proof) के अनसिक्योर्ड लोन मिलना मुश्किल होता है, लेकिन आप गोल्ड लोन, लोन अगेंस्ट प्रॉपर्टी या बैंकिंग सरोगेट प्रोग्राम के ज़रिए लोन ले सकते हैं। हमारी टीम आपको सही रास्ता बताएगी।" },
  { "keywords": ["emi calculator","emi kaise nikale","monthly installment","calculate emi","ईएमआई कैलकुलेटर","ईएमआई कैसे निकालें","मासिक किस्त"],
    "answer_en": "Aap humari website ke 'EMI Calculator' page par jaakar Loan Amount, Interest Rate aur Tenure slider set karke turant apni exact monthly EMI aur total interest dekh sakte hain!",
    "answer_hi": "आप हमारी वेबसाइट के 'EMI Calculator' पेज पर जाकर लोन राशि, ब्याज दर और अवधि का स्लाइडर सेट करके तुरंत अपनी सटीक मासिक ईएमआई और कुल ब्याज देख सकते हैं!" },
  { "keywords": ["eligibility","kitna loan mil sakta hai","loan eligibility","age limit","लोन पात्रता","कितना लोन मिल सकता है","उम्र सीमा"],
    "answer_en": "Aam taur par applicant ki umar 21 se 60 saal (self-employed ke liye 65 saal) ke beech honi chahiye aur ek regular source of income hona zaroori hai.",
    "answer_hi": "आमतौर पर आवेदक की उम्र 21 से 60 साल (स्व-रोज़गार के लिए 65 साल) के बीच होनी चाहिए और आय का एक नियमित स्रोत होना ज़रूरी है।" },
  { "keywords": ["foir","existing emi","pehle se loan hai","second loan","पहले से लोन है","दूसरा लोन"],
    "answer_en": "Ji haan! Banks aapki total monthly income aur chal rahi EMIs (FOIR) ka ratio dekhte hain. Agar aapki income extra EMI afford kar sakti hai, toh aapko naya loan zaroor mil sakta hai.",
    "answer_hi": "जी हाँ! बैंक आपकी कुल मासिक आय और चल रही ईएमआई (FOIR) का अनुपात देखते हैं। अगर आपकी आय अतिरिक्त ईएमआई का भार उठा सकती है, तो आपको नया लोन ज़रूर मिल सकता है।" },
  { "keywords": ["guarantor","gawah","kisi ki guarantee","गारंटर","गवाह","किसी की गारंटी"],
    "answer_en": "Standard Personal Loan, Car Loan aur Two-Wheeler Loan mein kisi guarantor ki zarurat nahi hoti. Sirf kuch special cases mein hi lender guarantor maangta hai.",
    "answer_hi": "सामान्य पर्सनल लोन, कार लोन और टू-व्हीलर लोन में किसी गारंटर की ज़रूरत नहीं होती। केवल कुछ विशेष मामलों में ही बैंक गारंटर की मांग करता है।" },
  { "keywords": ["bank partners","kaun se bank","lenders","nbfc","कौन से बैंक","बैंक पार्टनर्स"],
    "answer_en": "Hum HDFC Bank, ICICI Bank, SBI, Axis Bank, Kotak Mahindra, IDFC First, IndusInd, Yes Bank, Bank of Baroda, PNB aur kai top NBFCs ke saath kaam karte hain.",
    "answer_hi": "हम एचडीएफसी बैंक (HDFC), आईसीआईसीआई बैंक (ICICI), एसबीआई (SBI), एक्सिस बैंक, कोटक महिंद्रा, आईडीएफसी फर्स्ट, इंडसइंड, यस बैंक, बैंक ऑफ बड़ौदा, पीएनबी और कई प्रमुख एनबीएफसी के साथ काम करते हैं।" },
  { "keywords": ["rejection","loan reject","kyu reject hota hai","loan declined","लोन रिजेक्ट","लोन क्यों रिजेक्ट होता है"],
    "answer_en": "Aksar incomplete documents, kam CIBIL score ya galat bank mein apply karne se loan reject hota hai. Hum pehle hi aapki profile check karke sahi lender mein file lagate hain taaki approval chances high rahein.",
    "answer_hi": "अक्सर अधूरे दस्तावेज़ों, कम सिबिल स्कोर या गलत बैंक में आवेदन करने से लोन रिजेक्ट होता है। हम पहले ही आपकी प्रोफाइल की जांच करके सही बैंक में फाइल लगाते हैं ताकि मंजूरी की संभावना अधिक रहे।" },
  { "keywords": ["insurance","bima","motor insurance","vehicle insurance","इंश्योरेंस","बीमा","मोटर इंश्योरेंस","वाहन बीमा"],
    "answer_en": "Hum Two-Wheeler Insurance (Bike & Scooter) aur Four-Wheeler Insurance (Car) ke liye India ke top general insurers se best quotes aur instant policy issuance dilate hain.",
    "answer_hi": "हम टू-व्हीलर इंश्योरेंस (बाइक और स्कूटर) और फोर-व्हीलर इंश्योरेंस (कार) के लिए भारत की टॉप जनरल इंश्योरेंस कंपनियों से बेस्ट कोट्स और तुरंत पॉलिसी जारी करवाते हैं।" },
  { "keywords": ["two wheeler insurance","bike insurance","scooter bima","scooty insurance","बाइक इंश्योरेंस","टू व्हीलर बीमा","स्कूटी बीमा"],
    "answer_en": "Indian roads par bike ya scooter chalane ke liye valid insurance kanooni taur par anivarya hai aur accidents ya chori se bachata hai. Umang FinCare ke zariye aapko sirf 5-10 minute mein policy mil jati hai!",
    "answer_hi": "भारतीय सड़कों पर बाइक या स्कूटर चलाने के लिए वैध इंश्योरेंस कानूनी रूप से अनिवार्य है और यह दुर्घटनाओं या चोरी से बचाता है। उमंग फिनकेयर के ज़रिए आपको केवल 5-10 मिनट में पॉलिसी मिल जाती है!" },
  { "keywords": ["four wheeler insurance","car insurance","gadi ka bima","motor policy","कार इंश्योरेंस","गाड़ी का बीमा","फोर व्हीलर बीमा"],
    "answer_en": "Bas apni car ka registration number, pichhli policy details aur pasandida add-ons share karein. Hum top insurers ke quotes compare karke aapko best premium aur cashless garage coverage dilayenge.",
    "answer_hi": "बस अपनी कार का रजिस्ट्रेशन नंबर, पिछली पॉलिसी की जानकारी और पसंदीदा ऐड-ऑन्स शेयर करें। हम टॉप इंश्योरेंस कंपनियों के कोट्स की तुलना करके आपको बेस्ट प्रीमियम और कैशलेस गैराज कवरेज दिलाएंगे।" },
  { "keywords": ["third party","tp insurance","third party cover","kya hota hai","थर्ड पार्टी इंश्योरेंस","थर्ड पार्टी बीमा"],
    "answer_en": "Third-Party insurance aapki gadi se kisi doosre vyakti (third party) ko hui chot, death ya unki property ke nuksan ki legal liability cover karta hai. Yeh Motor Vehicles Act ke tehat mandatory hai, par isme aapki apni gadi ka damage cover nahi hota.",
    "answer_hi": "थर्ड-पार्टी इंश्योरेंस आपकी गाड़ी से किसी दूसरे व्यक्ति (थर्ड पार्टी) को हुई चोट, मृत्यु या उनकी संपत्ति के नुकसान की कानूनी देयता को कवर करता है। यह मोटर वाहन अधिनियम के तहत अनिवार्य है, लेकिन इसमें आपकी अपनी गाड़ी का नुकसान कवर नहीं होता।" },
  { "keywords": ["comprehensive insurance","first party","full insurance","package policy","कॉम्प्रिहेंसिव इंश्योरेंस","फर्स्ट पार्टी बीमा","फुल इंश्योरेंस"],
    "answer_en": "Comprehensive cover ek complete shield hai! Isme Third-Party liability ke saath-saath aapki apni car ya bike ko accident, chori, aag, baadh (flood) aur natural disasters se hone wala nuksan bhi cover hota hai.",
    "answer_hi": "कॉम्प्रिहेंसिव कवर एक संपूर्ण सुरक्षा कवच है! इसमें थर्ड-पार्टी देयता के साथ-साथ आपकी अपनी कार या बाइक को दुर्घटना, चोरी, आग, बाढ़ और प्राकृतिक आपदाओं से होने वाला नुकसान भी कवर होता है।" },
  { "keywords": ["third party vs comprehensive","difference","kaunsa lu","better cover","थर्ड पार्टी और कॉम्प्रिहेंसिव में अंतर","कौन सा बीमा लूं"],
    "answer_en": "Agar aapki gadi nayi hai ya daily use hoti hai, toh Comprehensive cover best hai kyunki yeh aapke repair kharche bachata hai. Third-Party sirf bahut purani gadiyon ke liye theek rehta hai jinki resale value kam ho.",
    "answer_hi": "अगर आपकी गाड़ी नई है या रोज़ाना उपयोग होती है, तो कॉम्प्रिहेंसिव कवर सबसे अच्छा है क्योंकि यह आपके मरम्मत के खर्च बचाता है। थर्ड-पार्टी केवल बहुत पुरानी गाड़ियों के लिए ठीक रहता है जिनकी रीसेल वैल्यू कम हो।" },
  { "keywords": ["idv","insured declared value","gadi ki value","claim value","आईडीवी","गाड़ी की वैल्यू","इंश्योर्ड डिक्लेयर्ड वैल्यू"],
    "answer_en": "IDV aapki gadi ki current market value hoti hai jo insurer fix karta hai. Agar gadi chori ho jaye ya total loss ho jaye, toh insurer aapko maximum IDV ke barabar claim amount deta hai.",
    "answer_hi": "आईडीवी (IDV) आपकी गाड़ी की वर्तमान बाज़ार कीमत होती है जिसे बीमा कंपनी तय करती है। यदि गाड़ी चोरी हो जाए या पूरी तरह क्षतिग्रस्त (total loss) हो जाए, तो बीमा कंपनी आपको अधिकतम आईडीवी के बराबर क्लेम राशि देती है।" },
  { "keywords": ["zero depreciation","zero dep","bumper to bumper","nil dep","ज़ीरो डेप्रिसिएशन","बंपर टू बंपर बीमा"],
    "answer_en": "Normal policy mein claim ke waqt plastic, rubber aur metal parts par depreciation kat-ta hai. Zero Depreciation add-on lene par aapko bina kisi part depreciation deduction ke poora claim milta hai!",
    "answer_hi": "सामान्य पॉलिसी में क्लेम के समय प्लास्टिक, रबर और धातु के पुर्जों पर डेप्रिसिएशन कटता है। ज़ीरो डेप्रिसिएशन ऐड-ऑन लेने पर आपको बिना किसी कटौती के पूरा क्लेम मिलता है!" },
  { "keywords": ["ncb","no claim bonus","discount on renewal","claim nahi liya","नो क्लेम बोनस","रिन्यूअल पर छूट"],
    "answer_en": "Agar aap poore policy year mein koi claim nahi lete, toh renewal par insurer aapko Own-Damage premium mein 20% se 50% tak ka discount deta hai—ise hi No-Claim Bonus (NCB) kehte hain.",
    "answer_hi": "अगर आप पूरे पॉलिसी वर्ष में कोई क्लेम नहीं लेते हैं, तो रिन्यूअल पर बीमा कंपनी आपको ओन-डैमेज प्रीमियम में 20% से 50% तक की छूट देती है—इसे ही नो-क्लेम बोनस (NCB) कहते हैं।" },
  { "keywords": ["ncb transfer","insurer change","company badalna","bonus transfer","एनसीबी ट्रांसफर","कंपनी बदलना"],
    "answer_en": "Bilkul nahi! NCB aapka reward hai, kisi ek company ka nahi. Aap insurer change karte waqt ya nayi gadi kharidte waqt apna NCB discount aasani se transfer kar sakte hain.",
    "answer_hi": "बिल्कुल नहीं! एनसीबी (NCB) आपका इनाम है, किसी एक कंपनी का नहीं। आप बीमा कंपनी बदलते समय या नई गाड़ी खरीदते समय अपना एनसीबी डिस्काउंट आसानी से ट्रांसफर कर सकते हैं।" },
  { "keywords": ["engine protect","water damage","baarish","flood engine","इंजन प्रोटेक्ट","बारिश में इंजन खराब"],
    "answer_en": "Standard policy mein baarish ke paani (hydrostatic lock) ya oil leakage se engine kharab hone par cover nahi milta. Engine Protection add-on is mehenge repair kharche ko poori tarah cover karta hai.",
    "answer_hi": "सामान्य पॉलिसी में बारिश के पानी या ऑयल लीकेज से इंजन खराब होने पर कवर नहीं मिलता। इंजन प्रोटेक्शन ऐड-ऑन इस महंगे मरम्मत खर्च को पूरी तरह कवर करता है।" },
  { "keywords": ["return to invoice","rti","invoice value","new car total loss","रिटर्न टू इनवॉइस","नई कार की पूरी कीमत"],
    "answer_en": "RTI add-on lene par agar aapki nayi gadi chori ho jaye ya total loss ho jaye, toh aapko IDV ke bajay gadi ki original on-road invoice price (registration + road tax sahit) wapas milti hai.",
    "answer_hi": "रिटर्न टू इनवॉइस (RTI) ऐड-ऑन लेने पर यदि आपकी नई गाड़ी चोरी हो जाए या पूरी तरह क्षतिग्रस्त हो जाए, तो आपको आईडीवी के बजाय गाड़ी की मूल ऑन-रोड इनवॉइस कीमत (रजिस्ट्रेशन और रोड टैक्स सहित) वापस मिलती है।" },
  { "keywords": ["roadside assistance","rsa","towing","puncture","breakdown","रोडसाइड असिस्टेंस","टोइंग सुविधा","गाड़ी खराब"],
    "answer_en": "Agar raaste mein aapki gadi kharab ho jaye, battery down ho jaye, ya tyre puncture ho jaye, toh RSA add-on ke tehat aapko 24x7 towing, mechanic aur emergency fuel help milti hai.",
    "answer_hi": "अगर रास्ते में आपकी गाड़ी खराब हो जाए, बैटरी डाउन हो जाए या टायर पंक्चर हो जाए, तो आरएसए (RSA) ऐड-ऑन के तहत आपको 24x7 टोइंग, मैकेनिक और इमरजेंसी ईंधन की सहायता मिलती है।" },
  { "keywords": ["consumables cover","nut bolt","engine oil claim","कंज्यूमेबल्स कवर","इंजन ऑयल क्लेम"],
    "answer_en": "Accident repair ke dauran lagne wale engine oil, coolant, nuts, bolts, screws aur brake oil ka kharcha standard policy mein nahi milta—Consumables Cover in sabhi chhote-bade kharchon ko cover karta hai.",
    "answer_hi": "दुर्घटना की मरम्मत के दौरान लगने वाले इंजन ऑयल, कूलेंट, नट-बोल्ट, स्क्रू और ब्रेक ऑयल का खर्च सामान्य पॉलिसी में नहीं मिलता—कंज्यूमेबल्स कवर इन सभी छोटे-बड़े खर्चों को कवर करता है।" },
  { "keywords": ["cashless garage","cashless repair","network workshop","कैशलेस गैराज","कैशलेस रिपेयर"],
    "answer_en": "Jab aap insurer ke authorized network garage mein gadi repair karate hain, toh insurance company approved bill seedha garage ko pay karti hai. Aapko sirf compulsory deductible aur non-covered items hi dene hote hain.",
    "answer_hi": "जब आप बीमा कंपनी के अधिकृत नेटवर्क गैराज में गाड़ी की मरम्मत कराते हैं, तो बीमा कंपनी स्वीकृत बिल सीधे गैराज को भुगतान करती है। आपको केवल अनिवार्य डिडक्टिबल और नॉन-कवर्ड आइटम्स ही देने होते हैं।" },
  { "keywords": ["claim documents","claim ke kagaz","accident claim","claim kaise kare","क्लेम के कागज़","क्लेम कैसे करें","एक्सीडेंट क्लेम"],
    "answer_en": "Claim ke liye filled Claim Form, active Insurance Policy copy, gadi ki RC copy, driver ka valid Driving Licence, aur theft ya major accident ke case mein Police FIR copy aur garage estimate chahiye hota hai.",
    "answer_hi": "क्लेम के लिए भरा हुआ क्लेम फॉर्म, सक्रिय बीमा पॉलिसी की कॉपी, गाड़ी की आरसी कॉपी, ड्राइवर का वैध ड्राइविंग लाइसेंस, और चोरी या बड़ी दुर्घटना के मामले में पुलिस एफआईआर कॉपी और गैराज एस्टीमेट चाहिए होता है।" },
  { "keywords": ["expired policy","policy lapse","break in insurance","renew expired","पॉलिसी एक्सपायर","बीमा खत्म हो गया","रिन्यूअल"],
    "answer_en": "Koi tension nahi! Agar policy expire ho gayi hai, toh bhi hum turant renewal karwa sakte hain. Bas gadi ka ek chhota sa digital video/photo inspection hoga aur aapki policy phir se active ho jayegi.",
    "answer_hi": "कोई टेंशन नहीं! अगर पॉलिसी एक्सपायर हो गई है, तो भी हम तुरंत रिन्यूअल करवा सकते हैं। बस गाड़ी का एक छोटा सा डिजिटल वीडियो/फोटो इंस्पेक्शन होगा और आपकी पॉलिसी फिर से सक्रिय हो जाएगी।" },
  { "keywords": ["timely renewal","time par renew","late renewal fine","challan","समय पर रिन्यूअल","चालान से बचें"],
    "answer_en": "Time par renewal karne se aap ₹2,000-₹4,000 ke traffic challan se bachte hain, aapka No-Claim Bonus (NCB) safe rehta hai, aur gadi ke physical inspection ka jhanjhat bhi nahi hota.",
    "answer_hi": "समय पर रिन्यूअल करने से आप ₹2,000-₹4,000 के ट्रैफिक चालान से बचते हैं, आपका नो-क्लेम बोनस (NCB) सुरक्षित रहता है और गाड़ी के फिजिकल इंस्पेक्शन का झंझट भी नहीं होता।" },
  { "keywords": ["pa cover","personal accident cover","owner driver","15 lakh","पर्सनल एक्सीडेंट कवर","15 लाख बीमा"],
    "answer_en": "Yeh owner-driver ke liye ₹15 lakh tak ka accidental death aur permanent disability cover hota hai. Agar aapke paas kisi doosri vehicle policy mein pehle se ₹15 lakh ka PA cover hai, toh aapko ise dobara lene ki zarurat nahi hoti.",
    "answer_hi": "यह वाहन मालिक-चालक के लिए ₹15 लाख तक का आकस्मिक मृत्यु और स्थायी विकलांगता कवर होता है। यदि आपके पास किसी अन्य वाहन पॉलिसी में पहले से ₹15 लाख का पीए कवर है, तो आपको इसे दोबारा लेने की ज़रूरत नहीं होती।" },
  { "keywords": ["insurance partners","kaun si insurance company","insurers","कौन सी इंश्योरेंस कंपनी","बीमा कंपनियां"],
    "answer_en": "Hum HDFC ERGO, ICICI Lombard, SBI General, Tata AIG, Bajaj Allianz, New India Assurance, Reliance General aur anya top IRDAI-approved insurers ke saath kaam karte hain.",
    "answer_hi": "हम एचडीएफसी एर्गो (HDFC ERGO), आईसीआईसीआई लोम्बार्ड (ICICI Lombard), एसबीआई जनरल, टाटा एआईजी (Tata AIG), बजाज आलियांज, न्यू इंडिया एश्योरेंस, रिलायंस जनरल और अन्य प्रमुख आईआरडीएआई-स्वीकृत बीमा कंपनियों के साथ काम करते हैं।" },
  { "keywords": ["name transfer","rc transfer","second hand bike insurance","ownership change","नाम ट्रांसफर","आरसी ट्रांसफर"],
    "answer_en": "RC transfer hone ke 14 din ke andar insurance policy mein bhi naye owner ka naam transfer karwana zaroori hota hai, warna claim reject ho sakta hai. Hum is endorsement process mein aapki poori help karte hain.",
    "answer_hi": "आरसी (RC) ट्रांसफर होने के 14 दिनों के अंदर बीमा पॉलिसी में भी नए मालिक का नाम ट्रांसफर करवाना ज़रूरी होता है, वरना क्लेम रिजेक्ट हो सकता है। हम इस एंडोर्समेंट प्रक्रिया में आपकी पूरी मदद करते हैं।" },
  { "keywords": ["cng kit","lpg kit","cng endorsement","सीएनजी किट","एलपीजी किट"],
    "answer_en": "Ji haan! External CNG ya LPG kit lagwane par use RC aur insurance policy dono mein endorse karwana zaroori hai, taaki kit aur gadi dono ko full claim protection mile.",
    "answer_hi": "जी हाँ! बाहर से सीएनजी या एलपीजी किट लगवाने पर उसे आरसी और बीमा पॉलिसी दोनों में दर्ज (endorse) करवाना ज़रूरी है, ताकि किट और गाड़ी दोनों को पूरा क्लेम सुरक्षा कवच मिले।" },
  { "keywords": ["stolen vehicle","gadi chori","theft claim","गाड़ी चोरी","चोरी का क्लेम"],
    "answer_en": "Sabse pehle turant nazdiki police station mein FIR darj karayein aur 24 ghante ke andar apni insurance company aur RTO ko inform karein. Humari team claim paperwork mein aapka saath degi.",
    "answer_hi": "सबसे पहले तुरंत नज़दीकी पुलिस स्टेशन में एफआईआर (FIR) दर्ज कराएं और 24 घंटे के अंदर अपनी बीमा कंपनी और आरटीओ (RTO) को सूचित करें। हमारी टीम क्लेम की कागज़ी कार्रवाई में आपका पूरा साथ देगी।" },
  { "keywords": ["premium calculation","premium kaise banta hai","sasta insurance","प्रीमियम कैसे तय होता है","सस्ता बीमा"],
    "answer_en": "Premium aapki gadi ke model, engine CC, registration city (RTO), gadi ki age (IDV), No-Claim Bonus (NCB), aur aapke chune gaye add-ons par depend karta hai.",
    "answer_hi": "प्रीमियम आपकी गाड़ी के मॉडल, इंजन सीसी, रजिस्ट्रेशन शहर (RTO), गाड़ी की उम्र (IDV), नो-क्लेम बोनस (NCB) और आपके चुने गए ऐड-ऑन्स पर निर्भर करता है।" },
  { "keywords": ["5 year third party","new bike 5 year","new car 3 year","5 साल थर्ड पार्टी","3 साल थर्ड पार्टी"],
    "answer_en": "Supreme Court aur IRDAI ke niyam ke mutabik, har nayi bike par 5 saal ka aur nayi car par 3 saal ka Third-Party cover mandatory hai, jabki Own-Damage cover aap har saal renew kar sakte hain.",
    "answer_hi": "सुप्रीम कोर्ट और आईआरडीएआई (IRDAI) के नियम के मुताबिक, हर नई बाइक पर 5 साल का और नई कार पर 3 साल का थर्ड-पार्टी कवर अनिवार्य है, जबकि ओन-डैमेज कवर आप हर साल रिन्यू कर सकते हैं।" },
  { "keywords": ["why choose us","kyu chune","advantage","trust","क्यों चुनें","फायदे","भरोसा"],
    "answer_en": "Ek bank ya insurer aapko sirf apna hi product dikhayega, jabki Umang FinCare aapko multiple top banks aur insurers ke offers ek jagah compare karke deta hai—plus personal advisor aur end-to-end documentation support!",
    "answer_hi": "एक बैंक या बीमा कंपनी आपको केवल अपना ही उत्पाद दिखाएगी, जबकि उमंग फिनकेयर आपको कई प्रमुख बैंकों और बीमा कंपनियों के ऑफर्स एक ही जगह तुलना करके देता है—साथ ही व्यक्तिगत सलाहकार और संपूर्ण दस्तावेज़ सहायता भी!" },
  { "keywords": ["process","kaise kaam karta hai","steps","how it works","प्रक्रिया","कैसे काम करता है"],
    "answer_en": "Bahut simple 5 steps hain: 1) Aap apni Enquiry share karein, 2) Humara advisor Consultation dega, 3) Best offers ka Comparison hoga, 4) Documents ke saath Application file hogi, aur 5) Fast Approval/Disbursal milega!",
    "answer_hi": "यह बहुत ही सरल 5 चरणों की प्रक्रिया है: 1) आप अपनी पूछताछ (Enquiry) साझा करें, 2) हमारा सलाहकार परामर्श देगा, 3) बेस्ट ऑफर्स की तुलना होगी, 4) दस्तावेज़ों के साथ आवेदन दाखिल होगा, और 5) तेज़ मंजूरी और भुगतान मिलेगा!" },
  { "keywords": ["privacy","data safe","security","information leak","प्राइवेसी","डेटा सुरक्षित","गोपनीयता"],
    "answer_en": "100% safe! Hum aapka data na toh apne servers par store karte hain aur na hi kisi third-party marketer ko bechte hain. Aapki details sirf aapki loan ya insurance enquiry poori karne ke liye use hoti hain.",
    "answer_hi": "100% सुरक्षित! हम आपका डेटा न तो अपने सर्वर पर स्टोर करते हैं और न ही किसी थर्ड-पार्टी मार्केटर को बेचते हैं। आपकी जानकारी केवल आपकी लोन या इंश्योरेंस की ज़रूरत को पूरा करने के लिए उपयोग होती है।" },
  { "keywords": ["final approval","guarantee","bank discretion","disclaimer","गारंटी","अंतिम मंजूरी"],
    "answer_en": "Hum ek loan aur insurance facilitator hain aur aapki file ko sabse suitable lender ke paas best tarike se present karte hain. Final approval, loan amount aur interest rate bank ya insurer ke credit policies par depend karta hai.",
    "answer_hi": "हम एक लोन और इंश्योरेंस फैसिलिटेटर हैं और आपकी फाइल को सबसे उपयुक्त बैंक या कंपनी के पास बेहतर तरीके से प्रस्तुत करते हैं। अंतिम मंजूरी, लोन राशि और ब्याज दर बैंक या बीमा कंपनी की नीतियों पर निर्भर करती है।" },
  { "keywords": ["founder","owner","malik","umang sahu","संस्थापक","मालिक","उमंग साहू"],
    "answer_en": "Umang FinCare ki sthapna Mr. Umang Sahu ne is mission ke saath ki hai ki Bharat ke har parivar aur vyapari ko aasani se aur bharose ke saath loan aur insurance mil sake.",
    "answer_hi": "उमंग फिनकेयर की स्थापना श्री उमंग साहू (Mr. Umang Sahu) ने इस मिशन के साथ की है कि भारत के हर परिवार और व्यापारी को आसानी से और भरोसे के साथ लोन और इंश्योरेंस मिल सके।" },
  { "keywords": ["digital process","online apply","ghar baithe","paperless","डिजिटल प्रक्रिया","ऑनलाइन आवेदन","घर बैठे"],
    "answer_en": "Ji haan! Motor insurance toh 100% online aur instant hai, aur zyada tar Personal, Business aur Home Loans mein bhi digital KYC aur online document upload ki suvidha uplabdh hai.",
    "answer_hi": "जी हाँ! मोटर इंश्योरेंस तो 100% ऑनलाइन और तुरंत है, और ज़्यादातर पर्सनल, बिज़नेस और होम लोन में भी डिजिटल केवाईसी और ऑनलाइन दस्तावेज़ अपलोड करने की सुविधा उपलब्ध है।" },
  { "keywords": ["emi bounce","late payment","emi miss","penalty charge","ईएमआई बाउंस","किस्त छूट गई","लेट पेमेंट"],
    "answer_en": "EMI miss hone par bank bounce charges aur late payment penalty lagata hai, aur isse aapka CIBIL score bhi kharab hota hai. Isliye auto-debit account mein hamesha sufficient balance rakhein.",
    "answer_hi": "ईएमआई चूकने पर बैंक बाउंस चार्ज और लेट पेमेंट जुर्माना लगाता है, और इससे आपका सिबिल स्कोर भी खराब होता है। इसलिए ऑटो-डेबिट खाते में हमेशा पर्याप्त बैलेंस रखें।" },
  { "keywords": ["fixed vs floating","interest type","kaunsa interest","फिक्स्ड और फ्लोटिंग ब्याज","ब्याज का प्रकार"],
    "answer_en": "Fixed rate mein poore tenure tak EMI same rehti hai, jabki Floating rate RBI ke repo rate ke saath ghat-ta ya badhta rehta hai. Home loans aksar floating rate par aur car/personal loans fixed rate par milte hain.",
    "answer_hi": "फिक्स्ड रेट में पूरी अवधि के दौरान ईएमआई समान रहती है, जबकि फ्लोटिंग रेट आरबीआई के रेपो रेट के साथ घटता या बढ़ता रहता है। होम लोन अक्सर फ्लोटिंग रेट पर और कार/पर्सनल लोन फिक्स्ड रेट पर मिलते हैं।" },
  { "keywords": ["processing fee","bank fee","file charge","प्रोसेसिंग फीस","फाइल चार्ज"],
    "answer_en": "Processing fee ek one-time administrative charge hai jo bank loan file process karne ke liye leta hai (normally loan amount ka 0.5% se 2% tak). Hum aapko kam se kam processing fee wale offers dhundh kar dete hain.",
    "answer_hi": "प्रोसेसिंग फीस एक बार लगने वाला प्रशासनिक शुल्क है जो बैंक लोन फाइल प्रोसेस करने के लिए लेता है (आमतौर पर लोन राशि का 0.5% से 2% तक)। हम आपको कम से कम प्रोसेसिंग फीस वाले ऑफर्स ढूंढ कर देते हैं।" },
  { "keywords": ["sanction letter","offer letter","approval letter","सैंक्शन लेटर","अप्रूवल लेटर"],
    "answer_en": "Sanction letter bank ka ek official document hota hai jisme aapka approved loan amount, interest rate, tenure aur terms likhe hote hain. Iske baad disbursement ka process shuru hota hai.",
    "answer_hi": "सैंक्शन लेटर बैंक का एक आधिकारिक दस्तावेज़ होता है जिसमें आपकी स्वीकृत लोन राशि, ब्याज दर, अवधि और शर्तें लिखी होती हैं। इसके बाद लोन वितरण (disbursement) की प्रक्रिया शुरू होती है।" },
  { "keywords": ["part payment","extra paisa jama","principal kam karna","पार्ट पेमेंट","अतिरिक्त पैसा जमा"],
    "answer_en": "Haan, jab bhi aapke paas bonus ya extra savings ho, aap part-payment karke apna principal amount aur aage ka interest bacha sakte hain (bank ke lock-in rules ke mutabik).",
    "answer_hi": "हाँ, जब भी आपके पास बोनस या अतिरिक्त बचत हो, आप पार्ट-पेमेंट करके अपना मूलधन और आगे का ब्याज बचा सकते हैं (बैंक के लॉक-इन नियमों के मुताबिक)।" },
  { "keywords": ["noc","loan close","loan khatam","hypothecation remove","एनओसी","लोन खत्म","हाइपोथिकेशन हटाना"],
    "answer_en": "Aakhiri EMI bharne ke baad bank se No Objection Certificate (NOC) aur Form 35 zaroor lein, taaki RTO mein gadi ki RC se ya property papers se bank ka lien/hypothecation hataya ja sake.",
    "answer_hi": "आखिरी ईएमआई भरने के बाद बैंक से नो ऑब्जेक्शन सर्टिफिकेट (NOC) और फॉर्म 35 ज़रूर लें, ताकि आरटीओ में गाड़ी की आरसी से या प्रॉपर्टी के कागज़ात से बैंक का हाइपोथिकेशन हटाया जा सके।" },
  { "keywords": ["nri loan","videsh mein rehte hain","nri home loan","एनआरआई लोन","विदेश में रहते हैं"],
    "answer_en": "Ji haan! Non-Resident Indians (NRIs) bhi India mein property kharidne ke liye Home Loan le sakte hain. Bas passport, visa, overseas work proof aur NRE/NRO bank statements ki zarurat hoti hai.",
    "answer_hi": "जी हाँ! अनिवासी भारतीय (NRIs) भी भारत में प्रॉपर्टी खरीदने के लिए होम लोन ले सकते हैं। बस पासपोर्ट, वीज़ा, विदेशी कार्य प्रमाण और एनआरई/एनआरओ (NRE/NRO) बैंक स्टेटमेंट की ज़रूरत होती है।" },
  { "keywords": ["women borrower","mahila","lady discount","female loan","महिला लोन","महिलाओं के लिए छूट"],
    "answer_en": "Haan, kai banks aur HFCs women applicants (ya woman primary co-owner) ko Home Loan interest rate mein 0.05% tak ki chhoot aur stamp duty mein bhi rajya ke niyam anusar fayda dete hain.",
    "answer_hi": "हाँ, कई बैंक और हाउसिंग फाइनेंस कंपनियां महिला आवेदकों (या महिला मुख्य सह-मालिक) को होम लोन की ब्याज दर में 0.05% तक की छूट और स्टाम्प ड्यूटी में भी राज्य के नियम अनुसार लाभ देती हैं।" },
  { "keywords": ["balance transfer personal","pl transfer","emi kam karni hai","पर्सनल लोन ट्रांसफर","ईएमआई कम करनी है"],
    "answer_en": "Bilkul! Agar aapka purana personal loan mehnga lag raha hai, toh hum use kam interest rate wale bank mein transfer karwa sakte hain jisse aapki har mahine ki EMI kam ho jayegi.",
    "answer_hi": "बिल्कुल! अगर आपका पुराना पर्सनल लोन महंगा लग रहा है, तो हम उसे कम ब्याज दर वाले बैंक में ट्रांसफर करवा सकते हैं जिससे आपकी हर महीने की ईएमआई कम हो जाएगी।" },
  { "keywords": ["commercial vehicle","auto","tempo","taxi insurance","कमर्शियल वाहन","ऑटो","टैक्सी बीमा"],
    "answer_en": "Ji haan, GIGA Auto loans aur commercial/passenger vehicles ke insurance ke liye aap humari team se contact kar sakte hain, hum aapko best available options guide karenge.",
    "answer_hi": "जी हाँ, गीगा ऑटो लोन और कमर्शियल/यात्री वाहनों के बीमा के लिए आप हमारी टीम से संपर्क कर सकते हैं, हम आपको सबसे बेहतर उपलब्ध विकल्पों के बारे में मार्गदर्शन करेंगे।" },
  { "keywords": ["enquiry","quote","apply now","form","callback","पूछताछ","कोटेशन","कॉल बैक","आवेदन करें"],
    "answer_en": "Bas website ke 'Contact Us' page par apna naam, 10-digit mobile number aur zarurat bhar kar submit kar dein, ya seedha +91 94138 34194 par WhatsApp karein. Hum turant madad ke liye taiyar hain!",
    "answer_hi": "बस वेबसाइट के 'Contact Us' पेज पर अपना नाम, 10-अंकों का मोबाइल नंबर और ज़रूरत भरकर सबमिट कर दें, या सीधा +91 94138 34194 पर व्हाट्सएप करें। हम तुरंत मदद के लिए तैयार हैं!" },
  { "keywords": ["thank you","thanks","shukriya","dhanyawad","bye","धन्यवाद","शुक्रिया","अलविदा"],
    "answer_en": "Aapka bahut-bahut dhanyawad! Umang FinCare hamesha aapki seva mein hai—Har Zarurat Mein Aapke Saath. Jab bhi loan ya insurance ki zarurat ho, bas Saathi AI ya +91 94138 34194 ko yaad kijiyega!",
    "answer_hi": "आपका बहुत-बहुत धन्यवाद! उमंग फिनकेयर हमेशा आपकी सेवा में है—हर ज़रूरत में आपके साथ। जब भी लोन या इंश्योरेंस की ज़रूरत हो, बस साथी AI या +91 94138 34194 को याद कीजिएगा!" }
];

/* ==========================================
   9. SAATHI AI CHATBOT LOGIC
   ========================================== */
let awaitingCallbackConfirmation = false;

function addSaathiMessage(text, sender) {
  const box = document.getElementById("saathiMessages");
  if (!box) return;
  const div = document.createElement("div");
  div.classList.add("msg", sender);
  div.innerText = text;
  box.appendChild(div);
  box.scrollTop = box.scrollHeight;
}

document.addEventListener("DOMContentLoaded", function () {
  const sendBtn   = document.getElementById("saathiSendBtn");
  const userInput = document.getElementById("saathiInput");
  const cbForm    = document.getElementById("saathiCallbackForm");
  const cbSubmit  = document.getElementById("cbSubmitBtn");

  if (!sendBtn || !userInput || !cbForm) return;

  sendBtn.addEventListener("click", handleUserMessage);
  userInput.addEventListener("keypress", function (e) {
    if (e.key === "Enter") handleUserMessage();
  });

  function handleUserMessage() {
    const text = userInput.value.trim();
    if (!text) return;
    addSaathiMessage(text, "user");
    userInput.value = "";
    setTimeout(() => processBotResponse(text), 600);
  }

  let lastAICallTime = 0;
  const aiCache = {};
  const SAATHI_SYNONYMS = {
    byaj: "interest",
    kitna: "amount",
    kagaz: "documents",
    paisa: "loan",
    bima: "insurance",
    gaadi: "vehicle",
    ghar: "home",
    jaldi: "fast"
  };

  function sanitizeForAI(text) {
    if (!text) return "";
    let cleaned = String(text)
      .replace(/<[^>]*>/g, "")
      .replace(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g, "[email]")
      .replace(/\b[A-Z]{5}[0-9]{4}[A-Z]\b/gi, "[pan]")
      .replace(/\b[A-Z]{4}0[A-Z0-9]{6}\b/gi, "[ifsc]")
      .replace(/(?:\+91[\s-]?)?\b\d{10}\b/g, "[number]")
      .replace(/\b\d{4}[\s-]?\d{4}[\s-]?\d{4}\b/g, "[number]")
      .replace(/\d{5,}/g, "[number]")
      .replace(/\b(my name is|i am|i'm)\s+[a-zA-Z]+(?:\s+[a-zA-Z]+){0,2}/gi, "my name is [name]")
      .replace(/\bmera\s+naam\s+[a-zA-Z\u0900-\u097F]+(?:\s+[a-zA-Z\u0900-\u097F]+){0,2}(?:\s+hai)?/gi, "my name is [name]")
      .replace(/मेरा\s+नाम\s+[\u0900-\u097Fa-zA-Z]+(?:\s+[\u0900-\u097Fa-zA-Z]+){0,2}(?:\s+है)?/gi, "my name is [name]")
      .trim();

    if (cleaned.length > 300) {
      cleaned = cleaned.slice(0, 300).trim();
    }
    return cleaned;
  }

  function showSaathiTyping() {
    const box = document.getElementById("saathiMessages");
    if (!box) return null;
    const div = document.createElement("div");
    div.className = "msg bot typing";
    div.setAttribute("aria-label", "Saathi AI is typing");
    div.innerHTML = "<span></span><span></span><span></span>";
    box.appendChild(div);
    box.scrollTop = box.scrollHeight;
    return div;
  }

  function removeSaathiTyping(typingEl) {
    if (typingEl && typingEl.parentNode) {
      typingEl.parentNode.removeChild(typingEl);
    }
  }

  async function callRealAI(sanitizedText) {
    console.log("[Saathi AI] Sending to external API:", sanitizedText);
    const systemPrompt =
      "You are Saathi AI, assistant for Umang FinCare (Indian loan & insurance facilitator). Answer in the same language the user used (Hindi/Hinglish/English). Keep answers under 80 words. If unrelated to finance, answer briefly and redirect to loan/insurance help. Never ask for personal info.";

    const combinedPrompt = `${systemPrompt}\n\nUser Question: ${sanitizedText}\nAnswer:`;
    const url = `https://text.pollinations.ai/${encodeURIComponent(combinedPrompt)}`;

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 8000);

    try {
      const response = await fetch(url, {
        method: "GET",
        signal: controller.signal
      });

      if (response.status === 402 || response.status === 429) {
        return { error: "rate_limit" };
      }

      if (!response.ok) {
        return null;
      }

      const replyText = (await response.text()).trim();
      return replyText || null;
    } catch (err) {
      return null;
    } finally {
      clearTimeout(timeoutId);
    }
  }

  async function processBotResponse(userText) {
    const lower = userText.toLowerCase();
    const isHindi = /[\u0900-\u097F]/.test(userText);

    if (awaitingCallbackConfirmation) {
      if (lower.includes("yes") || lower.includes("haan") || lower.includes("हाँ") || lower.includes("ok")) {
        addSaathiMessage("Great! Please fill the quick form below so our executive can call you back.", "bot");
        cbForm.style.display = "flex";
      } else {
        addSaathiMessage("No problem. How else can I help you today?", "bot");
      }
      awaitingCallbackConfirmation = false;
      return;
    }

    const normalizedWords = lower
      .replace(/[^\w\s\u0900-\u097F]/g, " ")
      .replace(/\s+/g, " ")
      .trim()
      .split(" ")
      .filter(Boolean)
      .map(function (word) {
        return Object.prototype.hasOwnProperty.call(SAATHI_SYNONYMS, word)
          ? SAATHI_SYNONYMS[word]
          : word;
      });
    const normalizedText = normalizedWords.join(" ");

    let matched = null;
    let bestScore = 0;
    let bestKwLen = 0;
    for (const faq of faqData) {
      if (!faq || !Array.isArray(faq.keywords)) continue;
      let faqBestScore = 0;
      let faqBestKwLen = 0;
      for (const rawKw of faq.keywords) {
        const kw = String(rawKw).toLowerCase().trim();
        if (!kw) continue;
        let kwScore = 0;
        if (/^[\x00-\x7F]+$/.test(kw)) {
          const escaped = kw.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
          const wordRegex = new RegExp("\\b" + escaped + "\\b", "i");
          if (wordRegex.test(normalizedText)) {
            kwScore += 10;
          } else if (kw.length >= 5 && normalizedText.includes(kw)) {
            kwScore += 5;
          }
          if (kwScore > 0 && new RegExp("^" + escaped + "(?:\\b|$)", "i").test(normalizedText)) {
            kwScore += 3;
          }
        } else {
          if (normalizedText.includes(kw)) {
            kwScore += 10;
            if (normalizedText.indexOf(kw) === 0) {
              kwScore += 3;
            }
          }
        }
        if (kwScore > faqBestScore || (kwScore === faqBestScore && kw.length > faqBestKwLen)) {
          faqBestScore = kwScore;
          faqBestKwLen = kw.length;
        }
      }
      if (faqBestScore > bestScore || (faqBestScore > 0 && faqBestScore === bestScore && faqBestKwLen > bestKwLen)) {
        bestScore = faqBestScore;
        bestKwLen = faqBestKwLen;
        matched = isHindi ? faq.answer_hi : faq.answer_en;
      }
    }

    if (bestScore > 0 && matched) {
      addSaathiMessage(matched, "bot");
      return;
    }

    const hasEmail = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/.test(userText);
    const hasPhoneOrId = /(?:\+91[\s-]?)?[6-9]\d{9}\b|\b\d{10,12}\b|\b\d{4}[\s-]\d{4}[\s-]\d{4}\b|\b[A-Z]{5}[0-9]{4}[A-Z]\b|\b[A-Z]{4}0[A-Z0-9]{6}\b/i.test(userText);

    if (hasEmail || hasPhoneOrId) {
      addSaathiMessage("Aapki personal details safe hain. Hamari team aapse connect karne ke liye neeche form bharein.", "bot");
      cbForm.style.display = "flex";
      awaitingCallbackConfirmation = false;
      return;
    }

    const sanitizedText = sanitizeForAI(userText);
    if (!sanitizedText) {
      cbForm.style.display = "flex";
      return;
    }

    if (Object.prototype.hasOwnProperty.call(aiCache, sanitizedText)) {
      addSaathiMessage(aiCache[sanitizedText], "bot");
      return;
    }

    if (Date.now() - lastAICallTime < 3000) {
      addSaathiMessage("Kripya 3 seconds baad try karein.", "bot");
      return;
    }

    const typingEl = showSaathiTyping();
    const aiResult = await callRealAI(sanitizedText);
    lastAICallTime = Date.now();
    removeSaathiTyping(typingEl);

    if (aiResult && aiResult.error === "rate_limit") {
      addSaathiMessage("AI abhi thoda busy hai, kripya 1 minute baad try karein.", "bot");
      return;
    }

    if (typeof aiResult === "string") {
      aiCache[sanitizedText] = aiResult;
      addSaathiMessage(aiResult, "bot");
      return;
    }

    if (isHindi) {
      addSaathiMessage("कृपया बेहतर सेवा के लिए नीचे फॉर्म भरें, हमारी टीम आपको कॉल बैक करेगी।", "bot");
    } else {
      addSaathiMessage("Please fill the quick form below; our executive will call you back.", "bot");
    }
    cbForm.style.display = "flex";
    awaitingCallbackConfirmation = false;
  }

  if (cbSubmit) {
    cbSubmit.addEventListener("click", function () {
      const name    = document.getElementById("cbName").value.trim();
      const phone   = document.getElementById("cbPhone").value.trim();
      const email   = document.getElementById("cbEmail").value.trim();
      const product = document.getElementById("cbProduct").value;
      const message = document.getElementById("cbMessage").value;

      if (!name || !phone || !email) {
        alert("Please fill Name, Phone, and Email.");
        return;
      }

      cbSubmit.innerText = "Sending...";
      cbSubmit.disabled = true;

      const fd = new FormData();
      fd.append("access_key", "593e056c-657f-4e15-aecc-515febafd6b3");
      fd.append("subject", "New Callback Request from Saathi AI");
      fd.append("name", name);
      fd.append("phone", phone);
      fd.append("email", email);
      fd.append("product", product || "");
      fd.append("message", message || "");

      fetch("https://api.web3forms.com/submit", { method: "POST", body: fd })
        .then(r => r.json())
        .then(data => {
          if (data.success) {
            addSaathiMessage("Thank you! Aapki request mil gayi hai. Hamari team 24 ghante mein aapse sampark karegi.", "bot");
            cbForm.style.display = "none";
            document.getElementById("cbName").value = "";
            document.getElementById("cbPhone").value = "";
            document.getElementById("cbEmail").value = "";
            document.getElementById("cbMessage").value = "";
          } else {
            addSaathiMessage("Sorry, there was an error. Please try calling us directly.", "bot");
          }
          cbSubmit.innerText = "Submit Request";
          cbSubmit.disabled = false;
        })
        .catch(() => {
          addSaathiMessage("Network error. Please try again.", "bot");
          cbSubmit.innerText = "Submit Request";
          cbSubmit.disabled = false;
        });
    });
  }
});


/* ==========================================
   10. SCROLL ANIMATION FOR ABOUT PAGE
   ========================================== */
document.addEventListener("DOMContentLoaded", function () {
  const animatedElements = document.querySelectorAll("[data-animate]");
  if (animatedElements.length === 0) return;

  if (!("IntersectionObserver" in window)) {
    animatedElements.forEach(el => el.classList.add("animate-in"));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("animate-in");
      }
    });
  }, { threshold: 0.12 });

  animatedElements.forEach(el => observer.observe(el));
});


/* ==========================================
   11. NEW MOBILE ADS SLIDER LOGIC
   ========================================== */
document.addEventListener("DOMContentLoaded", function () {
  const newSliderWrapper = document.getElementById("newAdsSliderWrapper");
  const newSliderTrack = document.getElementById("newAdsSliderTrack");
  const paginationContainer = document.getElementById("newAdsPagination");

  if (!newSliderWrapper || !newSliderTrack || !paginationContainer) return;

  const slides = Array.from(newSliderTrack.children);
  const totalSlides = slides.length;
  let currentIndex = 0;
  let autoSlideTimer = null;

  // Create Dots
  slides.forEach((_, index) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = index === 0 ? "new-slider-dot active" : "new-slider-dot";
    dot.setAttribute("aria-label", `Go to slide ${index + 1}`);
    dot.addEventListener("click", () => {
      goToSlide(index);
      resetTimer();
    });
    paginationContainer.appendChild(dot);
  });

  const dots = Array.from(paginationContainer.children);

  function goToSlide(index) {
    if (index < 0) currentIndex = totalSlides - 1;
    else if (index >= totalSlides) currentIndex = 0;
    else currentIndex = index;

    newSliderTrack.style.transform = `translateX(-${currentIndex * 100}%)`;
    dots.forEach((dot, i) => dot.classList.toggle("active", i === currentIndex));
  }

  function startTimer() {
    stopTimer();
    autoSlideTimer = setInterval(() => {
      goToSlide(currentIndex + 1);
    }, 4000); // 4 seconds auto-slide
  }

  function stopTimer() {
    if (autoSlideTimer) clearInterval(autoSlideTimer);
  }

  function resetTimer() {
    stopTimer();
    startTimer();
  }

  // Swipe Support (Touch)
  let touchStartX = 0;
  let touchCurrentX = 0;
  let isSwiping = false;

  newSliderWrapper.addEventListener("touchstart", (e) => {
    stopTimer();
    touchStartX = e.touches[0].clientX;
    touchCurrentX = touchStartX;
    isSwiping = true;
    newSliderTrack.style.transition = "none";
  }, { passive: true });

  newSliderWrapper.addEventListener("touchmove", (e) => {
    if (!isSwiping) return;
    touchCurrentX = e.touches[0].clientX;
    const diffX = touchCurrentX - touchStartX;
    const percentOffset = (diffX / newSliderWrapper.offsetWidth) * 100;
    newSliderTrack.style.transform = `translateX(${(-currentIndex * 100) + percentOffset}%)`;
  }, { passive: true });

  newSliderWrapper.addEventListener("touchend", () => {
    if (!isSwiping) return;
    isSwiping = false;
    const diffX = touchCurrentX - touchStartX;
    newSliderTrack.style.transition = "transform 0.4s ease-in-out";

    if (diffX < -40) {
      goToSlide(currentIndex + 1);
    } else if (diffX > 40) {
      goToSlide(currentIndex - 1);
    } else {
      goToSlide(currentIndex);
    }
    startTimer();
  });

  // Start auto slide
  startTimer();
});

/* ==========================================
   12. VEHICLE INSURANCE CHECK & 6-SECOND QUOTE LOADER
   ========================================== */
document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("vehicleCheckForm");
  const input = document.getElementById("vehicleRegInput");
  const errorEl = document.getElementById("vehicleRegError");
  const overlay = document.getElementById("quoteLoadingOverlay");
  const invalidOverlay = document.getElementById("invalidVehicleOverlay");
  const reenterBtn = document.getElementById("reenterVehicleBtn");
  let redirectTimer = null;

  if (!form || !input) return;

  const VALID_STATE_CODES = {
    AP: 1, AR: 1, AS: 1, BR: 1, CG: 1, CH: 1, DD: 1, DL: 1, DN: 1,
    GA: 1, GJ: 1, HR: 1, HP: 1, JK: 1, JH: 1, KA: 1, KL: 1, LA: 1,
    LD: 1, MH: 1, ML: 1, MN: 1, MP: 1, MZ: 1, NL: 1, OD: 1, PB: 1,
    PY: 1, RJ: 1, SK: 1, TN: 1, TR: 1, TS: 1, UK: 1, UP: 1, WB: 1,
    AN: 1, BH: 1
  };

  function normalizeAndValidateVehicle(raw) {
    const cleaned = raw.replace(/[\s-]+/g, "").toUpperCase();
    if (!cleaned) return { valid: false, cleaned: "" };

    const stdMatch = cleaned.match(/^([A-Z]{2})([0-9]{2})([A-HJ-NP-Z]{1,3})([0-9]{4})$/);
    if (stdMatch) {
      const state = stdMatch[1];
      const rto = parseInt(stdMatch[2], 10);
      const num = parseInt(stdMatch[4], 10);
      if (VALID_STATE_CODES[state] && rto >= 1 && rto <= 99 && num >= 1 && num <= 9999) {
        return { valid: true, cleaned: cleaned };
      }
      return { valid: false, cleaned: cleaned };
    }

    const bhMatch = cleaned.match(/^([0-9]{2})BH([0-9]{4})([A-HJ-NP-Z]{2})$/);
    if (bhMatch) {
      const bhNum = parseInt(bhMatch[2], 10);
      if (bhNum >= 1 && bhNum <= 9999) {
        return { valid: true, cleaned: cleaned };
      }
    }

    return { valid: false, cleaned: cleaned };
  }

  function showInvalidPopup() {
    input.classList.add("is-invalid");
    if (errorEl) errorEl.textContent = "";
    if (invalidOverlay) {
      invalidOverlay.classList.add("active");
      invalidOverlay.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      if (reenterBtn) reenterBtn.focus();
    } else {
      input.focus();
    }
  }

  function closeInvalidPopup(focusInput) {
    if (invalidOverlay) {
      invalidOverlay.classList.remove("active");
      invalidOverlay.setAttribute("aria-hidden", "true");
    }
    document.body.style.overflow = "";
    if (focusInput) {
      input.focus();
      if (input.value) input.select();
    }
  }

  if (reenterBtn) {
    reenterBtn.addEventListener("click", function () {
      closeInvalidPopup(true);
    });
  }

  if (invalidOverlay) {
    invalidOverlay.addEventListener("click", function (e) {
      if (e.target === invalidOverlay) {
        closeInvalidPopup(true);
      }
    });
  }

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && invalidOverlay && invalidOverlay.classList.contains("active")) {
      closeInvalidPopup(true);
    }
  });

  window.addEventListener("pageshow", function () {
    if (redirectTimer) {
      clearTimeout(redirectTimer);
      redirectTimer = null;
    }
    if (overlay) {
      overlay.classList.remove("active");
      overlay.setAttribute("aria-hidden", "true");
    }
    closeInvalidPopup(false);
  });

  input.addEventListener("input", function () {
    this.value = this.value.toUpperCase();
    if (errorEl) errorEl.textContent = "";
    this.classList.remove("is-invalid");
  });

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    const rawVal = input.value.trim().toUpperCase();
    input.value = rawVal;

    const check = normalizeAndValidateVehicle(rawVal);
    if (!check.valid) {
      showInvalidPopup();
      return;
    }

    if (redirectTimer) return;
    closeInvalidPopup(false);
    input.classList.remove("is-invalid");

    if (overlay) {
      overlay.classList.add("active");
      overlay.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
    }

    redirectTimer = setTimeout(function () {
      window.location.href = "quote-result.html?vehicle=" + encodeURIComponent(check.cleaned);
    }, 6000);
  });
});

/* ==========================================
   13. LUXURY UI ENHANCEMENTS (REVEAL, COUNTERS, CURSOR SPOTLIGHT)
   ========================================== */
document.addEventListener("DOMContentLoaded", function () {
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // A. Smooth Image Reveal / Skeleton for Quote Result Blur Image
  const quoteBlurImg = document.querySelector(".quote-result-blur-img");
  if (quoteBlurImg) {
    const frame = quoteBlurImg.closest(".quote-result-frame");
    if (frame && !quoteBlurImg.complete) {
      frame.classList.add("is-img-loading");
      const revealFrame = function () {
        frame.classList.remove("is-img-loading");
      };
      quoteBlurImg.addEventListener("load", revealFrame, { once: true });
      quoteBlurImg.addEventListener("error", revealFrame, { once: true });
    }
  }

  // B. Scroll-Reveal Animations via IntersectionObserver
  const revealTargets = document.querySelectorAll(
    ".section-heading, .trust-card, .big-action-card, .fintech-stat-card, .ins-trust-badge-card, .loan-solution-card, .loan-eligibility-bar, .mini-estimator-card, .claim-step-card, .blog-article-card, .why-compare-card, .why-review-card, .why-hero-scorecard, .process-step, details.faq-item, .cta-banner-inner"
  );
  if (!prefersReducedMotion && "IntersectionObserver" in window && revealTargets.length) {
    const revealObserver = new IntersectionObserver(
      function (entries, obs) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("reveal-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -24px 0px" }
    );

    revealTargets.forEach(function (el, idx) {
      el.classList.add("reveal-ready");
      if (el.matches(".trust-card, .process-step, .ins-trust-badge-card, .why-review-card, .fintech-stat-card")) {
        el.style.transitionDelay = Math.min((idx % 6) * 55, 220) + "ms";
      }
      revealObserver.observe(el);
    });
  }

  // C. Animated Stat Counters (Integer & Decimal) When in View
  const statValues = document.querySelectorAll(".fintech-stat-value[data-count], .rating-text[data-count-decimal]");
  if (statValues.length) {
    function runCounter(el) {
      if (el.dataset.counted === "1") return;
      el.dataset.counted = "1";
      const isDecimal = el.hasAttribute("data-count-decimal");
      const target = parseFloat(isDecimal ? el.getAttribute("data-count-decimal") : el.dataset.count) || 0;
      const prefix = el.dataset.prefix || "";
      const suffix = el.dataset.suffix || "";

      if (prefersReducedMotion) {
        el.textContent = prefix + (isDecimal ? target.toFixed(1) : target) + suffix;
        return;
      }

      const duration = 1100;
      const startTime = performance.now();
      function tick(now) {
        const elapsed = Math.min((now - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - elapsed, 3);
        const raw = target * eased;
        const formatted = isDecimal ? raw.toFixed(1) : String(Math.round(raw));
        el.textContent = prefix + formatted + suffix;
        if (elapsed < 1) {
          requestAnimationFrame(tick);
        } else {
          el.textContent = prefix + (isDecimal ? target.toFixed(1) : target) + suffix;
        }
      }
      requestAnimationFrame(tick);
    }

    if ("IntersectionObserver" in window) {
      const counterObserver = new IntersectionObserver(
        function (entries, obs) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              runCounter(entry.target);
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.25 }
      );
      statValues.forEach(function (el) {
        counterObserver.observe(el);
      });
    } else {
      statValues.forEach(runCounter);
    }
  }

  // D. Subtle Radial Spotlight Following Desktop Pointer on Cards
  if (!prefersReducedMotion && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    document.addEventListener(
      "pointermove",
      function (e) {
        const card = e.target.closest ? e.target.closest(".card, .why-us-card, .why-compare-card") : null;
        if (!card) return;
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--mx", e.clientX - rect.left + "px");
        card.style.setProperty("--my", e.clientY - rect.top + "px");
      },
      { passive: true }
    );
  }
});

/* ==========================================
   14. COVERAGE CLARITY TABS, MINI ESTIMATOR & CLAIM TIMELINE
   ========================================== */
document.addEventListener("DOMContentLoaded", function () {
  // 1. IRDAI 4-Layer Coverage Tabs
  const coverageTabGroups = document.querySelectorAll("[data-coverage-tabs]");
  coverageTabGroups.forEach(function (group) {
    const buttons = group.querySelectorAll(".coverage-tab-btn");
    const panels = group.querySelectorAll(".coverage-panel");

    buttons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        const target = btn.getAttribute("data-coverage-target");
        buttons.forEach(function (b) {
          b.classList.remove("active");
          b.setAttribute("aria-selected", "false");
        });
        panels.forEach(function (p) {
          p.classList.remove("active");
        });
        btn.classList.add("active");
        btn.setAttribute("aria-selected", "true");
        const activePanel = group.querySelector('[data-coverage-panel="' + target + '"]');
        if (activePanel) activePanel.classList.add("active");
      });
    });
  });

  // 2. Compact EMI / Premium Estimator Widget (Scoped via data-* to avoid ID clashes)
  const estimators = document.querySelectorAll("[data-mini-estimator]");
  function formatINRCompact(val) {
    return "₹" + Math.round(val).toLocaleString("en-IN");
  }

  estimators.forEach(function (est) {
    const amtRange = est.querySelector('[data-est-range="amount"]');
    const amtNum = est.querySelector('[data-est-num="amount"]');
    const rateRange = est.querySelector('[data-est-range="rate"]');
    const rateNum = est.querySelector('[data-est-num="rate"]');
    const tenureRange = est.querySelector('[data-est-range="tenure"]');
    const tenureNum = est.querySelector('[data-est-num="tenure"]');

    const outEmi = est.querySelector('[data-est-out="emi"]');
    const outInterest = est.querySelector('[data-est-out="interest"]');
    const outTotal = est.querySelector('[data-est-out="total"]');
    const outCover = est.querySelector('[data-est-out="cover"]');

    if (!amtRange || !rateRange || !tenureRange || !outEmi) return;

    function clampNum(v, min, max) {
      if (isNaN(v)) return min;
      return Math.min(Math.max(v, min), max);
    }

    function syncEstTrack(el) {
      if (!el) return;
      const min = parseFloat(el.min) || 0;
      const max = parseFloat(el.max) || 100;
      const val = parseFloat(el.value) || min;
      const pct = max > min ? ((val - min) / (max - min)) * 100 : 0;
      el.style.setProperty("--range-pct", Math.max(0, Math.min(100, pct)).toFixed(2) + "%");
    }

    function recalc() {
      syncEstTrack(amtRange);
      syncEstTrack(rateRange);
      syncEstTrack(tenureRange);
      const P = parseFloat(amtRange.value) || 0;
      const annualRate = parseFloat(rateRange.value) || 0;
      const n = parseInt(tenureRange.value, 10) || 1;
      const r = annualRate / 12 / 100;

      let emi = 0;
      let total = 0;
      let interest = 0;

      if (P > 0 && n > 0) {
        if (r === 0) {
          emi = P / n;
          total = P;
          interest = 0;
        } else {
          const factor = Math.pow(1 + r, n);
          emi = (P * r * factor) / (factor - 1);
          total = emi * n;
          interest = total - P;
        }
      }

      outEmi.textContent = formatINRCompact(emi);
      if (outInterest) outInterest.textContent = formatINRCompact(interest);
      if (outTotal) outTotal.textContent = formatINRCompact(total);
      if (outCover) {
        const indicativeCover = Math.max(950, P * 0.022);
        outCover.textContent = formatINRCompact(indicativeCover) + "/yr";
      }
    }

    function syncPair(rangeEl, numEl) {
      if (!rangeEl || !numEl) return;
      rangeEl.addEventListener("input", function () {
        numEl.value = rangeEl.value;
        recalc();
      });
      numEl.addEventListener("input", function () {
        const val = parseFloat(numEl.value);
        if (!isNaN(val)) {
          rangeEl.value = clampNum(val, parseFloat(rangeEl.min), parseFloat(rangeEl.max));
          recalc();
        }
      });
      numEl.addEventListener("change", function () {
        const clamped = clampNum(parseFloat(numEl.value), parseFloat(rangeEl.min), parseFloat(rangeEl.max));
        numEl.value = clamped;
        rangeEl.value = clamped;
        recalc();
      });
    }

    syncPair(amtRange, amtNum);
    syncPair(rateRange, rateNum);
    syncPair(tenureRange, tenureNum);
    recalc();
  });

  // 3. 4-Step Cashless Claim Timeline & 5-Step Process Progress Bar on Scroll
  const timelineTracks = document.querySelectorAll(".claim-timeline-track, .why-process-timeline");
  if (timelineTracks.length) {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !("IntersectionObserver" in window)) {
      timelineTracks.forEach(function (t) {
        t.classList.add("timeline-animated");
      });
    } else {
      const timelineObs = new IntersectionObserver(
        function (entries, obs) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add("timeline-animated");
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.25 }
      );
      timelineTracks.forEach(function (t) {
        timelineObs.observe(t);
      });
    }
  }
});

/* ==========================================
   15. BLOG HUB CATEGORY FILTER & PAGINATION
   ========================================== */
document.addEventListener("DOMContentLoaded", function () {
  const filterBtns = document.querySelectorAll(".blog-filter-btn[data-blog-filter]");
  const cards = Array.from(document.querySelectorAll(".blog-article-card[data-blog-cats]"));
  const paginationWrap = document.getElementById("blogPagination");

  if (!cards.length || !paginationWrap) return;

  const perPage = 4;
  let activeCategory = "all";
  let currentPage = 1;

  function getFilteredCards() {
    if (activeCategory === "all") return cards;
    return cards.filter(function (c) {
      const cats = (c.getAttribute("data-blog-cats") || "").split(/\s+/);
      return cats.indexOf(activeCategory) !== -1;
    });
  }

  function renderBlogGrid() {
    const filtered = getFilteredCards();
    const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
    if (currentPage > totalPages) currentPage = totalPages;

    const start = (currentPage - 1) * perPage;
    const end = start + perPage;

    cards.forEach(function (c) {
      c.style.display = "none";
    });

    filtered.slice(start, end).forEach(function (c) {
      c.style.display = "flex";
    });

    paginationWrap.innerHTML = "";
    if (totalPages <= 1) return;

    for (let p = 1; p <= totalPages; p++) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "blog-page-btn" + (p === currentPage ? " active" : "");
      btn.textContent = String(p);
      btn.setAttribute("aria-label", "Page " + p);
      btn.addEventListener("click", function () {
        currentPage = p;
        renderBlogGrid();
        const hub = document.getElementById("blog-articles-hub");
        if (hub) hub.scrollIntoView({ behavior: "smooth", block: "start" });
      });
      paginationWrap.appendChild(btn);
    }
  }

  filterBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      activeCategory = btn.getAttribute("data-blog-filter") || "all";
      currentPage = 1;
      filterBtns.forEach(function (b) {
        b.classList.remove("active");
        b.setAttribute("aria-pressed", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-pressed", "true");
      renderBlogGrid();
    });
  });

  renderBlogGrid();
});

/* ==========================================
   16. MOBILE LOAN SOLUTIONS CAROUSEL DOTS SYNC + AUTO-SWIPE (MOBILE ONLY)
   ========================================== */
document.addEventListener("DOMContentLoaded", function () {
  const track = document.querySelector(".loan-solutions-grid");
  const dotsWrap = document.getElementById("loanSwipeDots");
  if (!track || !dotsWrap) return;

  const cards = Array.from(track.querySelectorAll(".loan-solution-card"));
  if (!cards.length) return;

  const mobileQuery = window.matchMedia("(max-width: 768px)");
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let activeIndex = 0;
  let autoSwipeTimer = null;
  let resumeTimer = null;

  function setDotActive(index) {
    activeIndex = ((index % cards.length) + cards.length) % cards.length;
    dots.forEach(function (d, i) {
      d.classList.toggle("active", i === activeIndex);
    });
  }

  function scrollToCard(index) {
    if (!mobileQuery.matches) return;
    const targetIdx = ((index % cards.length) + cards.length) % cards.length;
    const targetCard = cards[targetIdx];
    setDotActive(targetIdx);
    track.scrollTo({
      left: targetCard.offsetLeft - track.offsetLeft,
      behavior: "smooth"
    });
  }

  function stopAutoSwipe() {
    if (autoSwipeTimer) {
      clearInterval(autoSwipeTimer);
      autoSwipeTimer = null;
    }
    if (resumeTimer) {
      clearTimeout(resumeTimer);
      resumeTimer = null;
    }
  }

  function startAutoSwipe() {
    stopAutoSwipe();
    if (!mobileQuery.matches || prefersReduced || cards.length < 2) return;
    autoSwipeTimer = setInterval(function () {
      scrollToCard(activeIndex + 1);
    }, 3500);
  }

  function pauseAndScheduleResume() {
    stopAutoSwipe();
    if (!mobileQuery.matches || prefersReduced) return;
    resumeTimer = setTimeout(function () {
      startAutoSwipe();
    }, 4500);
  }

  const dots = cards.map(function (_, idx) {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = "loan-swipe-dot" + (idx === 0 ? " active" : "");
    dot.setAttribute("aria-label", "View loan option " + (idx + 1));
    dot.addEventListener("click", function () {
      scrollToCard(idx);
      pauseAndScheduleResume();
    });
    dotsWrap.appendChild(dot);
    return dot;
  });

  function updateActiveLoanDot() {
    if (!mobileQuery.matches) return;
    const scrollLeft = track.scrollLeft;
    let closestIdx = 0;
    let minDiff = Infinity;
    cards.forEach(function (card, idx) {
      const diff = Math.abs((card.offsetLeft - track.offsetLeft) - scrollLeft);
      if (diff < minDiff) {
        minDiff = diff;
        closestIdx = idx;
      }
    });
    setDotActive(closestIdx);
  }

  track.addEventListener("scroll", updateActiveLoanDot, { passive: true });
  track.addEventListener("touchstart", pauseAndScheduleResume, { passive: true });
  track.addEventListener("touchend", pauseAndScheduleResume, { passive: true });
  track.addEventListener("pointerdown", pauseAndScheduleResume, { passive: true });

  function handleViewportChange() {
    if (mobileQuery.matches) {
      startAutoSwipe();
    } else {
      stopAutoSwipe();
      track.scrollLeft = 0;
    }
  }

  if (typeof mobileQuery.addEventListener === "function") {
    mobileQuery.addEventListener("change", handleViewportChange);
  } else {
    window.addEventListener("resize", handleViewportChange, { passive: true });
  }

  startAutoSwipe();
});

/* ==========================================
   17. AUTO-PLAYING AD VIDEOS (MUTED DEFAULT, TAP TO TOGGLE SOUND)
   ========================================== */
document.addEventListener("DOMContentLoaded", function () {
  const videoWrappers = document.querySelectorAll("[data-video-ad]");
  if (!videoWrappers.length) return;

  videoWrappers.forEach(function (wrapper) {
    const video = wrapper.querySelector("video");
    const soundBtn = wrapper.querySelector(".video-sound-btn");
    const hint = wrapper.querySelector(".video-tap-hint");
    if (!video) return;

    video.muted = true;
    const playPromise = video.play();
    if (playPromise && typeof playPromise.catch === "function") {
      playPromise.catch(function () {});
    }

    function syncVideoAudioUI() {
      const isUnmuted = !video.muted;
      wrapper.classList.toggle("is-sound-on", isUnmuted);
      if (soundBtn) {
        soundBtn.setAttribute("aria-pressed", String(isUnmuted));
      }
      if (hint && isUnmuted) {
        hint.classList.add("is-unmuted");
      }
    }

    function toggleSound(e) {
      if (e) e.stopPropagation();
      video.muted = !video.muted;
      if (video.paused) {
        const p = video.play();
        if (p && typeof p.catch === "function") p.catch(function () {});
      }
      syncVideoAudioUI();
    }

    wrapper.addEventListener("click", toggleSound);
    if (soundBtn) {
      soundBtn.addEventListener("click", toggleSound);
    }
    syncVideoAudioUI();
  });
});