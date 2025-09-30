// === Navbar Toggle ===
const menuToggle = document.getElementById('menu-toggle');
const navLinks = document.getElementById('nav-links');
const menuIcon = menuToggle?.querySelector('i');

if (menuToggle && navLinks && menuIcon) {
  // Toggle menu saat hamburger diklik
  menuToggle.addEventListener('click', () => {
    const isActive = navLinks.classList.toggle('active');
    menuIcon.classList.toggle('fa-bars', !isActive);
    menuIcon.classList.toggle('fa-times', isActive);
  });

  // Tutup menu otomatis setelah klik salah satu link
  document.querySelectorAll('#nav-links a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('active');
      menuIcon.classList.remove('fa-times');
      menuIcon.classList.add('fa-bars');
    });
  });
}

// === Parallax effect hero image ===
const heroImage = document.querySelector('.hero-image img');
if (heroImage) {
  window.addEventListener('scroll', () => {
    const offset = window.pageYOffset;
    heroImage.style.transform = `translateY(${offset * 0.2}px) rotateY(${offset * 0.05}deg)`;
  });
}

// === Navbar smooth scroll highlight ===
const sections = document.querySelectorAll('section[id]');
const navItems = document.querySelectorAll('.nav-links a');

if (sections.length && navItems.length) {
  window.addEventListener('scroll', () => {
    let current = '';

    sections.forEach(section => {
      const sectionTop = section.offsetTop - 100;
      const sectionHeight = section.offsetHeight;

      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        current = section.getAttribute('id');
      }
    });

    navItems.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === '#' + current) {
        link.classList.add('active');
      }
    });
  });
}

// === Form ke Telegram ===
const form = document.getElementById('telegram-form');
const formStatus = document.getElementById('form-status');

if (form && formStatus) {
  form.addEventListener('submit', function(e) {
    e.preventDefault();

    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();

    if (!name || !email || !message) {
      formStatus.textContent = "❌ Semua kolom wajib diisi.";
      return;
    }

    const text = `📩 *Pesan dari Portfolio*\n\n*Nama:* ${name}\n*Email:* ${email}\n*Pesan:* ${message}`;
    const botToken = "8443391864:AAGAPzkv4H-VkhT91TYvlYM0JsaA92PE90o";
    const chatId = "5846509469";
    const url = `https://api.telegram.org/bot${botToken}/sendMessage`;

    fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: chatId,
        text: text,
        parse_mode: "Markdown"
      })
    })
      .then(response => response.json())
      .then(data => {
        if (data.ok) {
          formStatus.textContent = "✅ Pesan berhasil dikirim ke Telegram!";
          form.reset();
        } else {
          formStatus.textContent = "❌ Gagal mengirim pesan.";
          console.error(data);
        }
      })
      .catch(err => {
        console.error(err);
        formStatus.textContent = "❌ Terjadi kesalahan. Coba lagi.";
      });
  });
}
