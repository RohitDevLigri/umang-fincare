document.addEventListener("DOMContentLoaded", function() {
  const form = document.getElementById("enquiryForm"); // assuming ID is enquiryForm
  const nameInput = document.getElementById("fullName");
  const nameError = document.getElementById("nameError");
  const phoneInput = document.getElementById("phone"); // assuming ID is phone
  const phoneError = document.getElementById("phoneError");
  const emailInput = document.getElementById("email");
  const emailError = document.getElementById("emailError");
  const redirectInput = document.getElementById("redirectUrl");
  const submitBtn = document.getElementById("submitBtn"); // assuming ID is submitBtn

  if (redirectInput && (window.location.protocol === "http:" || window.location.protocol === "https:")) {
    redirectInput.value = new URL("thank-you.html", window.location.href).href;
  }

  if (form && phoneInput) {
    if (nameInput) {
      nameInput.addEventListener("input", function() {
        if (nameError) nameError.textContent = "";
        nameInput.classList.remove("is-invalid");
      });
    }

    if (emailInput) {
      emailInput.addEventListener("input", function() {
        if (emailError) emailError.textContent = "";
        emailInput.classList.remove("is-invalid");
      });
    }

    // Validate on input to clear errors
    phoneInput.addEventListener("input", function() {
      this.value = this.value.replace(/[^0-9]/g, ''); // Allow only numbers
      if (this.value.length > 10) {
        this.value = this.value.slice(0, 10); // Limit to 10 chars
      }
      
      if (phoneError) phoneError.style.display = "none";
      phoneInput.classList.remove("is-invalid");
      phoneInput.style.borderColor = "#e5e7eb";
    });

    form.addEventListener("submit", function(e) {
      let isValid = true;
      let firstInvalid = null;

      if (nameInput) {
        const nameValue = nameInput.value.trim();
        if (nameValue.length < 2) {
          isValid = false;
          if (nameError) nameError.textContent = "Please enter your full name.";
          nameInput.classList.add("is-invalid");
          if (!firstInvalid) firstInvalid = nameInput;
        }
      }

      const phoneValue = phoneInput.value.trim();
      // Indian mobile numbers are 10 digits, starting with 6, 7, 8, or 9
      const indianMobileRegex = /^[6-9]\d{9}$/;

      if (!indianMobileRegex.test(phoneValue)) {
        isValid = false;
        if (phoneError) phoneError.style.display = "block";
        phoneInput.classList.add("is-invalid");
        phoneInput.style.borderColor = "red";
        if (!firstInvalid) firstInvalid = phoneInput;
      }

      if (emailInput) {
        const emailValue = emailInput.value.trim();
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(emailValue)) {
          isValid = false;
          if (emailError) emailError.textContent = "Please enter a valid email address.";
          emailInput.classList.add("is-invalid");
          if (!firstInvalid) firstInvalid = emailInput;
        }
      }

      if (!isValid) {
        e.preventDefault(); // Stop submission
        if (firstInvalid) firstInvalid.focus();
        return false;
      }

      // If valid, let it submit (Web3Forms will handle it)
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = "Sending...";
      }
    });
  }
});