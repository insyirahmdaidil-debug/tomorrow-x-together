document.addEventListener("DOMContentLoaded", () => {
  // Select all elements that have the 'scroll-reveal' class
  const revealElements = document.querySelectorAll(".scroll-reveal");

  // Options for the Intersection Observer
  const observerOptions = {
    root: null, // Use the viewport as the root
    threshold: 0.15, // Trigger when 15% of the element is visible
    rootMargin: "0px 0px -50px 0px"
  };

  // Create the observer
  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        // Add the 'active' class to trigger CSS transition
        entry.target.classList.add("active");
        // Stop observing once the element has faded in
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Attach observer to each element
  revealElements.forEach(el => observer.observe(el));
});// JavaScript Document

document.addEventListener("DOMContentLoaded", function () {
  const revealElements = document.querySelectorAll(".scroll-reveal");

  const revealOnScroll = function () {
    const windowHeight = window.innerHeight;

    revealElements.forEach(function (element) {
      const elementTop = element.getBoundingClientRect().top;
      const revealPoint = 100; // Trigger threshold

      if (elementTop < windowHeight - revealPoint) {
        element.classList.add("active");
      }
    });
  };

  window.addEventListener("scroll", revealOnScroll);
  revealOnScroll(); // Trigger once on page load
});

document.addEventListener("DOMContentLoaded", function () {
  const revealElements = document.querySelectorAll(".scroll-reveal");

  const revealOnScroll = function () {
    const windowHeight = window.innerHeight;

    revealElements.forEach(function (element) {
      const elementTop = element.getBoundingClientRect().top;
      const revealPoint = 80;

      if (elementTop < windowHeight - revealPoint) {
        element.classList.add("active");
      }
    });
  };

  window.addEventListener("scroll", revealOnScroll);
  revealOnScroll(); // Trigger once on page load
});

// --- ALBUM POPUP MODAL ---
document.addEventListener("DOMContentLoaded", function () {
  const modal = document.getElementById("album-modal");
  const modalImg = document.getElementById("modal-img");
  const modalTitle = document.getElementById("modal-title");
  const modalTracklist = document.getElementById("modal-tracklist");
  const modalAudio = document.getElementById("modal-audio");
  const closeBtn = document.querySelector(".modal-close");
  const albumCards = document.querySelectorAll(".album-card");

  // Helper function to stop audio
  function stopAudio() {
    if (modalAudio) {
      modalAudio.pause();
      modalAudio.currentTime = 0;
    }
  }

  albumCards.forEach(card => {
    card.addEventListener("click", function () {
      const title = this.getAttribute("data-title");
      const img = this.getAttribute("data-img");
      const tracksRaw = this.getAttribute("data-tracks");
      const audioSrc = this.getAttribute("data-audio");

      if (!tracksRaw) return;

      // Update Modal Text and Image
      modalTitle.textContent = title;
      modalImg.src = img;
      modalTracklist.innerHTML = "";

      // Add Tracks
      const tracks = tracksRaw.split("|");
      tracks.forEach(track => {
        const li = document.createElement("li");
        li.textContent = track;
        modalTracklist.appendChild(li);
      });

      // Handle Audio Playback
      if (modalAudio && audioSrc) {
        modalAudio.src = audioSrc;
        modalAudio.play().catch(error => {
          // Handles browser autoplay policy restrictions smoothly
          console.log("Autoplay prevented by browser:", error);
        });
      } else if (modalAudio) {
        modalAudio.src = "";
      }

      // Show Modal
      modal.classList.add("active");
    });
  });

  // Close modal when clicking 'X'
  if (closeBtn) {
    closeBtn.addEventListener("click", function () {
      modal.classList.remove("active");
      stopAudio();
    });
  }

  // Close modal when clicking outside content box
  window.addEventListener("click", function (event) {
    if (event.target === modal) {
      modal.classList.remove("active");
      stopAudio();
    }
  });
});