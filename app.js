
document.addEventListener('DOMContentLoaded', () => {
  // --- Mobile Menu Toggle ---
  const menuBtn = document.getElementById('menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const menuIconOpen = document.getElementById('menu-icon-open');
  const menuIconClose = document.getElementById('menu-icon-close');

  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
      menuIconOpen.classList.toggle('hidden');
      menuIconClose.classList.toggle('hidden');
    });

    // Close mobile menu when a link is clicked
    const mobileLinks = mobileMenu.querySelectorAll('a');
    mobileLinks.forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
        menuIconOpen.classList.remove('hidden');
        menuIconClose.classList.add('hidden');
      });
    });
  }

  // --- Portfolio Filter ---
  const filterButtons = document.querySelectorAll('.filter-btn');
  const portfolioItems = document.querySelectorAll('.portfolio-item');

  filterButtons.forEach(button => {
    button.addEventListener('click', () => {
      // Remove active class from all buttons
      filterButtons.forEach(btn => {
        btn.classList.remove('bg-emerald-500', 'text-black');
        btn.classList.add('bg-gray-800', 'text-gray-300', 'hover:bg-gray-700');
      });

      // Add active class to clicked button
      button.classList.remove('bg-gray-800', 'text-gray-300', 'hover:bg-gray-700');
      button.classList.add('bg-emerald-500', 'text-black');

      const filterValue = button.getAttribute('data-filter');

      portfolioItems.forEach(item => {
        if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
          item.classList.remove('hidden');
        } else {
          item.classList.add('hidden');
        }
      });
    });
  });

  // --- Lightbox Modal ---
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxTitle = document.getElementById('lightbox-title');
  const lightboxCategory = document.getElementById('lightbox-category');
  const closeLightbox = document.getElementById('close-lightbox');
  const zoomContainers = document.querySelectorAll('.zoom-container');

  if (lightbox && lightboxImg && closeLightbox) {
    zoomContainers.forEach(container => {
      container.addEventListener('click', () => {
        const img = container.querySelector('img');
        const title = container.getAttribute('data-title') || 'ershoot_sportgraphy';
        const category = container.getAttribute('data-category-label') || 'Sport';

        if (img) {
          lightboxImg.src = img.src;
          lightboxTitle.textContent = title;
          lightboxCategory.textContent = category;
          lightbox.classList.remove('hidden');
          lightbox.classList.add('flex');
          document.body.style.overflow = 'hidden'; // Disable scroll
        }
      });
    });

    const hideLightbox = () => {
      lightbox.classList.add('hidden');
      lightbox.classList.remove('flex');
      document.body.style.overflow = ''; // Enable scroll
    };

    closeLightbox.addEventListener('click', hideLightbox);
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox || e.target.classList.contains('lightbox-overlay')) {
        hideLightbox();
      }
    });
  }

  // --- WhatsApp Booking Form System ---
  const bookingForm = document.getElementById('booking-form');
  if (bookingForm) {
    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();

      // Retrieve form values
      const name = document.getElementById('booking-name').value.trim();
      const category = document.getElementById('booking-category').value;
      const dateVal = document.getElementById('booking-date').value;
      const timeVal = document.getElementById('booking-time').value;
      const location = document.getElementById('booking-location').value.trim();
      const notes = document.getElementById('booking-notes').value.trim() || 'Tidak ada catatan tambahan';

      // Format Date to a more readable format (e.g. 13-07-2026)
      let formattedDate = dateVal;
      if (dateVal) {
        const dateParts = dateVal.split('-');
        if (dateParts.length === 3) {
          formattedDate = `${dateParts[2]}/${dateParts[1]}/${dateParts[0]}`;
        }
      }

      // Construct WhatsApp message text
      const targetPhone = '6288296995988';
      const intro = `Halo Bang Eri (ershoot_sportgraphy), saya ingin booking sesi foto olahraga. Berikut rinciannya:\n\n`;
      const details = 
        `📸 *Nama Lengkap:* ${name}\n` +
        `🏆 *Kategori Olahraga:* ${category}\n` +
        `📅 *Tanggal Sesi:* ${formattedDate}\n` +
        `⏰ *Waktu Sesi:* ${timeVal}\n` +
        `📍 *Lokasi/Venue:* ${location}\n` +
        `📝 *Catatan Khusus:* ${notes}\n\n`;
      const outro = `Apakah tanggal dan waktu tersebut tersedia? Terima kasih!`;

      const fullMessage = intro + details + outro;
      const waUrl = `https://api.whatsapp.com/send?phone=${targetPhone}&text=${encodeURIComponent(fullMessage)}`;

      // Open WA Chat
      window.open(waUrl, '_blank');
    });
  }
});

document.addEventListener("DOMContentLoaded", () => {

  const reveals = document.querySelectorAll(".reveal");

  const observer = new IntersectionObserver((entries) => {

      entries.forEach(entry => {

          if (entry.isIntersecting) {
              entry.target.classList.add("show");
          }

      });

  }, {
      threshold: 0.2
  });

  reveals.forEach(el => observer.observe(el));

});


