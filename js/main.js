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
// ==========================================
// 7. SAATHI AI CHATBOT LOGIC
// ==========================================
document.addEventListener("DOMContentLoaded", function () {
  const chatBtn = document.getElementById("saathiChatBtn");
  const chatWindow = document.getElementById("saathiChatWindow");
  const closeBtn = document.getElementById("saathiCloseBtn");
  const sendBtn = document.getElementById("saathiSendBtn");
  const userInput = document.getElementById("saathiInput");
  const messagesContainer = document.getElementById("saathiMessages");
  const callbackForm = document.getElementById("saathiCallbackForm");
  const cbSubmitBtn = document.getElementById("cbSubmitBtn");

  // अगर इस पेज पर चैटबॉक्स नहीं है, तो कोड रुक जाए
  if (!chatBtn) return;

  // आपका FAQ Data (जो Gemini ने दिया था)
  const faqData = [
    {
      "keywords": ["hello", "hi", "namaste", "hey", "saathi", "help", "नमस्ते", "हैलो", "साथी", "मदद", "सहायता"],
      "answer_en": "Namaste! Main Saathi AI hoon, Umang FinCare ka aapka apna financial assistant. Main aapko Home Loan, Personal Loan, Vehicle Loan aur Two/Four-Wheeler Insurance ki har zarurat mein guide kar sakta hoon. Bataiye, aaj hum aapki kya madad karein?",
      "answer_hi": "नमस्ते! मैं साथी AI हूँ, उमंग फिनकेयर (Umang FinCare) का आपका अपना फाइनेंशियल असिस्टेंट। मैं आपको होम लोन, पर्सनल लोन, व्हीकल लोन और टू/फोर-व्हीलर इंश्योरेंस की हर ज़रूरत में गाइड कर सकता हूँ। बताइए, आज हम आपकी क्या मदद करें?"
    },
    {
      "keywords": ["contact", "phone", "call", "whatsapp", "number", "baat karni hai", "संपर्क", "फोन", "कॉल", "व्हाट्सएप", "नंबर", "बात करनी है"],
      "answer_en": "Aap humein seedha +91 94138 34194 par call ya WhatsApp kar sakte hain, ya phir Umangfincare@zohomail.in par email bhej sakte hain.",
      "answer_hi": "आप हमें सीधा +91 94138 34194 पर कॉल या व्हाट्सएप कर सकते हैं, या फिर Umangfincare@zohomail.in पर ईमेल भेज सकते हैं।"
    },
    {
      "keywords": ["home loan", "ghar ka loan", "होम लोन", "घर का लोन"],
      "answer_en": "Home loan apply karna bahut aasan hai! Aap humein apni basic details aur property budget batayein, humari team top banks ke best offers compare karke aapse connect karegi.",
      "answer_hi": "होम लोन के लिए आवेदन करना बहुत आसान है! आप हमें अपनी बेसिक डिटेल्स और प्रॉपर्टी का बजट बताएं, हमारी टीम टॉप बैंक्स के बेस्ट ऑफर्स कम्पेयर करके आपसे कनेक्ट करेगी।"
    },
    {
      "keywords": ["personal loan", "pl", "पर्सनल लोन", "व्यक्तिगत ऋण"],
      "answer_en": "Personal Loan ek 100% collateral-free loan hai. Aap ise shaadi, medical emergency, travel, ya kisi bhi personal zarurat ke liye turant use kar sakte hain.",
      "answer_hi": "पर्सनल लोन एक 100% बिना गारंटी वाला लोन है। आप इसे शादी, मेडिकल इमरजेंसी, यात्रा या किसी भी निजी ज़रूरत के लिए तुरंत उपयोग कर सकते हैं।"
    },
    {
      "keywords": ["car loan", "vehicle loan", "कार लोन", "गाड़ी का लोन"],
      "answer_en": "New Car Loan mein select models aur strong credit profile par aapko car ki on-road price ka 90% se 100% tak funding mil sakti hai.",
      "answer_hi": "नई कार लोन में चुनिंदा मॉडल्स और मजबूत क्रेडिट प्रोफाइल पर आपको कार की ऑन-रोड कीमत का 90% से 100% तक फंडिंग मिल सकती है।"
    },
    {
      "keywords": ["insurance", "bima", "इंश्योरेंस", "बीमा"],
      "answer_en": "Hum Two-Wheeler aur Four-Wheeler Insurance ke liye India ke top insurers se best quotes aur instant policy issuance dilate hain.",
      "answer_hi": "हम टू-व्हीलर और फोर-व्हीलर इंश्योरेंस के लिए भारत की टॉप बीमा कंपनियों से बेस्ट कोट्स और तुरंत पॉलिसी जारी करवाते हैं।"
    }
    // यहाँ आप बाकी के सारे 50+ FAQs पेस्ट कर सकते हैं जो आपके पास JSON में हैं
  ];

  let awaitingCallbackConfirmation = false;

  // चैट खोलें/बंद करें
  chatBtn.addEventListener("click", () => {
    chatWindow.classList.toggle("active");
    if (chatWindow.classList.contains("active") && messagesContainer.innerHTML === "") {
      addMessage("Namaste! Main Saathi AI hoon Har Zarurat Mein Aapke Saath. Main aapki kaise madad kar sakta hoon aaj?", "bot");
    }
  });

  closeBtn.addEventListener("click", () => {
    chatWindow.classList.remove("active");
  });

  // मैसेज भेजें
  sendBtn.addEventListener("click", handleUserMessage);
  userInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") handleUserMessage();
  });

  function handleUserMessage() {
    const text = userInput.value.trim();
    if (text === "") return;

    // यूज़र का मैसेज दिखाएं
    addMessage(text, "user");
    userInput.value = "";

    // बॉट का रिप्लाई लॉजिक (थोड़ी देर बाद)
    setTimeout(() => {
      processBotResponse(text);
    }, 800);
  }

  function processBotResponse(userText) {
    const lowerText = userText.toLowerCase();

    // 1. अगर बॉट ने कॉलबैक पूछा था और यूज़र ने Yes/Haan कहा
    if (awaitingCallbackConfirmation) {
      if (lowerText.includes("yes") || lowerText.includes("haan") || lowerText.includes("हाँ") || lowerText.includes("ok")) {
        addMessage("Great! Please fill the quick form below so our executive can call you back.", "bot");
        callbackForm.style.display = "flex"; // फॉर्म खोलें
        awaitingCallbackConfirmation = false;
        return;
      } else {
        addMessage("No problem. How else can I help you today?", "bot");
        awaitingCallbackConfirmation = false;
        return;
      }
    }

    // 2. भाषा पहचानें (हिंदी या इंग्लिश/हिंग्लिश)
    const isHindi = /[\u0900-\u097F]/.test(userText);

    // 3. FAQ में मैच खोजें
    let matchedAnswer = null;

    for (const faq of faqData) {
      // चेक करें कि यूज़र के टेक्स्ट में कोई कीवर्ड है या नहीं
      const hasKeyword = faq.keywords.some(kw => lowerText.includes(kw.toLowerCase()));
      if (hasKeyword) {
        matchedAnswer = isHindi ? faq.answer_hi : faq.answer_en;
        break;
      }
    }

    // 4. अगर जवाब मिल गया
    if (matchedAnswer) {
      addMessage(matchedAnswer, "bot");
    } 
    // 5. अगर जवाब नहीं मिला (Fallback)
    else {
      if (isHindi) {
        addMessage("कृपया बेहतर सेवा के लिए हमारे एग्जीक्यूटिव से संपर्क करें। क्या मैं आपके लिए कॉल बैक की व्यवस्था कर सकता हूँ?", "bot");
      } else {
        addMessage("Please connect Our Exective For better Service. Can I arrange a call back request for you?", "bot");
      }
      awaitingCallbackConfirmation = true;
    }
  }

  // चैट में मैसेज दिखाने का फंक्शन
  function addMessage(text, sender) {
    const msgDiv = document.createElement("div");
    msgDiv.classList.add("msg", sender);
    msgDiv.innerText = text;
    messagesContainer.appendChild(msgDiv);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
  }

  // ==========================================
  // कॉलबैक फॉर्म सबमिट करना (Web3Forms)
  // ==========================================
  if (cbSubmitBtn) {
    cbSubmitBtn.addEventListener("click", function() {
      const name = document.getElementById("cbName").value;
      const phone = document.getElementById("cbPhone").value;
      const email = document.getElementById("cbEmail").value;
      const product = document.getElementById("cbProduct").value;
      const message = document.getElementById("cbMessage").value;

      // बेसिक वैलिडेशन
      if (!name || !phone || !email) {
        alert("Please fill Name, Phone, and Email.");
        return;
      }

      cbSubmitBtn.innerText = "Sending...";
      cbSubmitBtn.disabled = true;

      // Web3Forms पर डेटा भेजें
      const formData = new FormData();
      formData.append("access_key", "593e056c-657f-4e15-aecc-515febafd6b3"); // ⚠️ यहाँ अपनी Key डालें
      formData.append("subject", "New Callback Request from Saathi AI");
      formData.append("name", name);
      formData.append("phone", phone);
      formData.append("email", email);
      formData.append("product", product);
      formData.append("message", message);

      fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
      })
      .then(response => response.json())
      .then(data => {
        if (data.success) {
          addMessage("Thank you! Aapki request mil gayi hai. Hamari team 24 ghante mein aapse sampark karegi.", "bot");
          callbackForm.style.display = "none"; // फॉर्म छिपाएं
          // फॉर्म खाली करें
          document.getElementById("cbName").value = "";
          document.getElementById("cbPhone").value = "";
          document.getElementById("cbEmail").value = "";
          document.getElementById("cbMessage").value = "";
          cbSubmitBtn.innerText = "Submit Request";
          cbSubmitBtn.disabled = false;
        } else {
          addMessage("Sorry, there was an error. Please try calling us directly.", "bot");
          cbSubmitBtn.innerText = "Submit Request";
          cbSubmitBtn.disabled = false;
        }
      })
      .catch(error => {
        addMessage("Network error. Please try again.", "bot");
        cbSubmitBtn.innerText = "Submit Request";
        cbSubmitBtn.disabled = false;
      });
    });
  }
});