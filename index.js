// ==========================================
// MOBILE MENU
// ==========================================

const menuBtn =
  document.getElementById("menuBtn");

const navMenu =
  document.getElementById("navMenu");


menuBtn.addEventListener("click", () => {

  navMenu.classList.toggle("open");

});


// Close mobile menu after clicking a link

document
  .querySelectorAll("#navMenu a")
  .forEach((link) => {

    link.addEventListener("click", () => {

      navMenu.classList.remove("open");

    });

  });


// ==========================================
// DARK MODE
// ==========================================

const darkModeBtn =
  document.getElementById("darkModeBtn");


const savedTheme =
  localStorage.getItem("hobbyTheme");


if (savedTheme === "dark") {

  document.body.classList.add("dark");

  darkModeBtn.textContent = "☀️";

}


darkModeBtn.addEventListener("click", () => {

  document.body.classList.toggle("dark");


  const dark =
    document.body.classList.contains("dark");


  if (dark) {

    darkModeBtn.textContent = "☀️";

    localStorage.setItem(
      "hobbyTheme",
      "dark"
    );

  } else {

    darkModeBtn.textContent = "🌙";

    localStorage.setItem(
      "hobbyTheme",
      "light"
    );

  }

});


// ==========================================
// HOBBY SEARCH
// ==========================================

const searchInput =
  document.getElementById("searchInput");


const hobbyCards =
  document.querySelectorAll(".hobby-card");


const noResults =
  document.getElementById("noResults");


let currentCategory = "all";


function filterHobbies() {

  const search =
    searchInput.value
      .toLowerCase()
      .trim();


  let visibleCount = 0;


  hobbyCards.forEach((card) => {

    const title =
      card.dataset.title.toLowerCase();

    const category =
      card.dataset.category;


    const matchesSearch =
      title.includes(search);


    const matchesCategory =
      currentCategory === "all" ||
      category === currentCategory;


    if (
      matchesSearch &&
      matchesCategory
    ) {

      card.style.display = "";

      visibleCount++;

    } else {

      card.style.display = "none";

    }

  });


  if (visibleCount === 0) {

    noResults.style.display = "block";

  } else {

    noResults.style.display = "none";

  }

}


searchInput.addEventListener(
  "input",
  filterHobbies
);


// ==========================================
// CATEGORY FILTER
// ==========================================

const filters =
  document.querySelectorAll(".filter");


filters.forEach((filter) => {

  filter.addEventListener("click", () => {

    filters.forEach((item) => {

      item.classList.remove("active");

    });


    filter.classList.add("active");


    currentCategory =
      filter.dataset.category;


    filterHobbies();

  });

});


// ==========================================
// HOBBY MODAL
// ==========================================

const modal =
  document.getElementById("hobbyModal");


const modalImage =
  document.getElementById("modalImage");


const modalTitle =
  document.getElementById("modalTitle");


const modalDescription =
  document.getElementById("modalDescription");


const closeModal =
  document.getElementById("closeModal");


const modalCloseButton =
  document.getElementById("modalCloseButton");


const readButtons =
  document.querySelectorAll(".read-btn");


readButtons.forEach((button) => {

  button.addEventListener("click", () => {

    const title =
      button.dataset.title;

    const description =
      button.dataset.description;

    const image =
      button.dataset.image;


    modalTitle.textContent =
      title;

    modalDescription.textContent =
      description;

    modalImage.src =
      image;

    modalImage.alt =
      title;


    modal.classList.add("show");

    document.body.style.overflow =
      "hidden";

  });

});


function closeHobbyModal() {

  modal.classList.remove("show");

  document.body.style.overflow =
    "";

}


closeModal.addEventListener(
  "click",
  closeHobbyModal
);


modalCloseButton.addEventListener(
  "click",
  closeHobbyModal
);


// Close modal by clicking outside

modal.addEventListener("click", (event) => {

  if (event.target === modal) {

    closeHobbyModal();

  }

});


// Close modal with Escape

document.addEventListener(
  "keydown",
  (event) => {

    if (
      event.key === "Escape" &&
      modal.classList.contains("show")
    ) {

      closeHobbyModal();

    }

  }
);


// ==========================================
// NEWSLETTER
// ==========================================

const newsletterForm =
  document.getElementById(
    "newsletterForm"
  );


const email =
  document.getElementById("email");


const subscribeMessage =
  document.getElementById(
    "subscribeMessage"
  );


newsletterForm.addEventListener(
  "submit",
  (event) => {

    event.preventDefault();


    if (!email.value.trim()) {

      subscribeMessage.textContent =
        "Please enter your email address.";

      return;

    }


    subscribeMessage.textContent =
      "Thanks for subscribing! 🎉";


    email.value = "";

  }
);


// ==========================================
// FEATURED BLOG BUTTON
// ==========================================

const featuredBtn =
  document.getElementById("featuredBtn");


featuredBtn.addEventListener(
  "click",
  () => {

    window.scrollTo({
      top: document.getElementById("blog").offsetTop,
      behavior: "smooth"
    });

    alert(
      "Thanks for reading! More hobby articles are coming soon."
    );

  }
);


// ==========================================
// IMAGE ERROR HANDLING
// ==========================================

document
  .querySelectorAll("img")
  .forEach((image) => {

    image.addEventListener(
      "error",
      () => {

        image.style.background =
          "#e9e5f7";

        image.alt =
          "Hobby image";

      }
    );

  });