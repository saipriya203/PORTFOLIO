// ================= MOBILE MENU =================
const hamMenuBtn = document.querySelector('.header__main-ham-menu-cont');
const smallMenu = document.querySelector('.header__sm-menu');
const headerHamMenuBtn = document.querySelector('.header__main-ham-menu');
const headerHamMenuCloseBtn = document.querySelector('.header__main-ham-menu-close');
const headerSmallMenuLinks = document.querySelectorAll('.header__sm-menu-link');

hamMenuBtn.addEventListener('click', () => {
  smallMenu.classList.toggle('header__sm-menu--active');
  headerHamMenuBtn.classList.toggle('d-none');
  headerHamMenuCloseBtn.classList.toggle('d-none');
});

headerSmallMenuLinks.forEach(link => {
  link.addEventListener('click', () => {
    smallMenu.classList.remove('header__sm-menu--active');
    headerHamMenuBtn.classList.remove('d-none');
    headerHamMenuCloseBtn.classList.add('d-none');
  });
});

// ================= LOGO CLICK =================
document.querySelector('.header__logo-container')
  .addEventListener('click', () => {
    location.href = 'index.html';
  });

// ================= TOAST =================
const toast = document.getElementById("toast");
const toastMsg = document.getElementById("toast-message");

function showToast(message, isError = false) {
  toastMsg.textContent = message;
  toast.classList.toggle("error", isError);
  toast.classList.add("show");

  setTimeout(() => {
    toast.classList.remove("show");
    toast.classList.remove("error");
  }, 3000);
}

// ================= CONTACT FORM (EmailJS) =================
const form = document.getElementById("contact-form");
const submitBtn = document.getElementById("submit-btn");
const successBadge = document.getElementById("success-badge");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  if (this.company.value) return;

  submitBtn.disabled = true;

  emailjs
    .sendForm(
      "service_wif2uk4",
      "template_5ni77jh",
      this
    )
    .then(() => {
      console.log("Email sent"); // ✅ DEBUG

      successBadge.classList.add("show");

      setTimeout(() => {
        successBadge.classList.remove("show");
      }, 3000);

      this.reset();
    })
    .catch(err => {
      console.error(err);
    })
    .finally(() => {
      submitBtn.disabled = false;
    });
});

