/**
 * AS MAKİNA OTOMASYON - ETKİLEŞİM VE COMPONENT KONTROL MODÜLÜ
 * - Ortak Header/Footer aktif sayfa durumu ve sticky navigasyon
 * - Mobil menü erişilebilirlik kontrolü
 * - Referanslarımız sayfası kategori filtreleme ve proje detay modalı
 * - Çalışmalarımız -> İletişim sayfası otomatik hizmet seçimi (?service=...)
 * - Backend gerektirmeyen gerçek çalışan İletişim Formu (E-posta & WhatsApp & Formspree uyumlu)
 */

import { PROJECTS_DATA, SITE_CONFIG } from "./data.js";

document.addEventListener("DOMContentLoaded", () => {
  initStickyHeader();
  initMobileNavigation();
  initProjectGalleryAndModal();
  initContactServicePreselect();
  initContactFormHandler();
  initCurrentYear();
});

/**
 * 1. Scroll sırasında sabit kalan Header'a gölge ve kontrast ekler
 */
function initStickyHeader() {
  const header = document.querySelector(".site-header");
  if (!header) return;

  const updateHeader = () => {
    if (window.scrollY > 24) {
      header.classList.add("is-scrolled");
    } else {
      header.classList.remove("is-scrolled");
    }
  };

  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });
}

/**
 * 2. Mobil Menü Açma / Kapama ve Escape Tuşu Desteği
 */
function initMobileNavigation() {
  const toggleBtn = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");
  if (!toggleBtn || !nav) return;

  toggleBtn.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("is-open");
    toggleBtn.setAttribute("aria-expanded", String(isOpen));
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && nav.classList.contains("is-open")) {
      nav.classList.remove("is-open");
      toggleBtn.setAttribute("aria-expanded", "false");
      toggleBtn.focus();
    }
  });
}

/**
 * 3. Referanslarımız Sayfası Kategori Filtreleme & Detay Modalı
 */
function initProjectGalleryAndModal() {
  const filterButtons = document.querySelectorAll("[data-filter]");
  const projectCards = document.querySelectorAll("[data-project-category]");

  if (filterButtons.length > 0 && projectCards.length > 0) {
    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const targetCategory = btn.getAttribute("data-filter");

        filterButtons.forEach((b) => {
          b.classList.remove("is-active");
          b.setAttribute("aria-pressed", "false");
        });
        btn.classList.add("is-active");
        btn.setAttribute("aria-pressed", "true");

        projectCards.forEach((card) => {
          const cardCategory = card.getAttribute("data-project-category");
          if (targetCategory === "all" || cardCategory === targetCategory) {
            card.style.display = "flex";
          } else {
            card.style.display = "none";
          }
        });
      });
    });
  }

  // Proje Detay Modalı
  const modalBackdrop = document.getElementById("project-modal");
  if (!modalBackdrop) return;

  const modalTitle = document.getElementById("modal-title");
  const modalCategory = document.getElementById("modal-category");
  const modalImage = document.getElementById("modal-image");
  const modalDesc = document.getElementById("modal-desc");
  const modalAppArea = document.getElementById("modal-app-area");
  const modalHighlights = document.getElementById("modal-highlights");
  const modalTechList = document.getElementById("modal-tech-list");
  const modalCtaBtn = document.getElementById("modal-cta-btn");
  const closeButtons = modalBackdrop.querySelectorAll("[data-modal-close]");

  let lastFocusedElement = null;

  const openModal = (projectId) => {
    const project = PROJECTS_DATA.find((item) => item.id === projectId);
    if (!project) return;

    lastFocusedElement = document.activeElement;

    if (modalTitle) modalTitle.textContent = project.title;
    if (modalCategory) modalCategory.textContent = project.categoryLabel;
    if (modalImage) {
      modalImage.src = project.image;
      modalImage.alt = project.alt;
    }
    if (modalDesc) modalDesc.textContent = project.fullDesc;
    if (modalAppArea) modalAppArea.textContent = project.applicationArea;
    if (modalHighlights) modalHighlights.textContent = project.highlights;

    if (modalTechList) {
      modalTechList.innerHTML = project.technologies
        .map((tech) => `<li>${tech}</li>`)
        .join("");
    }

    if (modalCtaBtn) {
      modalCtaBtn.href = `iletisim.html?service=${encodeURIComponent(project.categoryLabel)}&project=${encodeURIComponent(project.title)}`;
    }

    modalBackdrop.classList.add("is-open");
    modalBackdrop.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";

    const closeBtn = modalBackdrop.querySelector(".modal-close");
    if (closeBtn) closeBtn.focus();
  };

  const closeModal = () => {
    modalBackdrop.classList.remove("is-open");
    modalBackdrop.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lastFocusedElement) lastFocusedElement.focus();
  };

  document.querySelectorAll("[data-open-project]").forEach((trigger) => {
    trigger.addEventListener("click", (e) => {
      e.preventDefault();
      const projectId = trigger.getAttribute("data-open-project");
      openModal(projectId);
    });
  });

  closeButtons.forEach((btn) => btn.addEventListener("click", closeModal));

  modalBackdrop.addEventListener("click", (e) => {
    if (e.target === modalBackdrop) closeModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modalBackdrop.classList.contains("is-open")) {
      closeModal();
    }
  });
}

/**
 * 4. Çalışmalarımız veya Referanslarımız sayfasından gelen ?service=... parametresini İletişim formuna doldurur
 */
function initContactServicePreselect() {
  const serviceSelect = document.getElementById("contact-service");
  const messageTextarea = document.getElementById("contact-message");
  if (!serviceSelect) return;

  const params = new URLSearchParams(window.location.search);
  const serviceParam = params.get("service");
  const projectParam = params.get("project");

  if (serviceParam) {
    const options = Array.from(serviceSelect.options);
    const matchingOption = options.find(
      (opt) =>
        opt.value.toLowerCase().includes(serviceParam.toLowerCase()) ||
        serviceParam.toLowerCase().includes(opt.value.toLowerCase())
    );
    if (matchingOption) {
      serviceSelect.value = matchingOption.value;
    }
  }

  if (projectParam && messageTextarea && !messageTextarea.value) {
    messageTextarea.value = `Merhaba, "${projectParam}" benzeri bir otomasyon projesi / çözümünüz hakkında görüşmek istiyoruz.`;
  }
}

/**
 * 5. İletişim Formu Gönderim Yöneticisi (Backend gerektirmeyen gerçek e-posta ve WhatsApp yönlendirmesi)
 */
function initContactFormHandler() {
  const form = document.getElementById("corporate-contact-form");
  const feedback = document.getElementById("form-feedback");
  const whatsappTrigger = document.getElementById("send-via-whatsapp");

  if (!form) return;

  const buildSummaryData = () => {
    const formData = new FormData(form);
    return {
      fullName: (formData.get("fullName") || "").toString().trim(),
      company: (formData.get("company") || "").toString().trim(),
      email: (formData.get("email") || "").toString().trim(),
      phone: (formData.get("phone") || "").toString().trim(),
      service: (formData.get("service") || "").toString().trim(),
      message: (formData.get("message") || "").toString().trim()
    };
  };

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const data = buildSummaryData();

    if (!data.fullName || !data.email || !data.message) {
      if (feedback) {
        feedback.textContent = "Lütfen zorunlu alanları (Ad Soyad, E-posta ve Proje Açıklaması) eksiksiz doldurunuz.";
        feedback.classList.add("is-visible");
      }
      return;
    }

    const endpoint = form.getAttribute("data-form-endpoint");

    // Eğer ileride Formspree / Web3Forms endpoint'i eklenirse doğrudan POST eder
    if (endpoint && endpoint.startsWith("https://")) {
      try {
        const response = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(data)
        });
        if (response.ok) {
          if (feedback) {
            feedback.innerHTML = `<strong>Talebiniz başarıyla alındı.</strong> Mühendislik ekibimiz en kısa sürede <em>${data.email}</em> üzerinden sizinle iletişime geçecektir.`;
            feedback.classList.add("is-visible");
          }
          form.reset();
          return;
        }
      } catch (_) {
        // Hata durumunda güvenli mailto fallback devreye girer
      }
    }

    // Backend gerektirmeyen doğrudan kurumsal e-posta oluşturucu
    const subject = encodeURIComponent(
      `[Proje Talebi] ${data.service || "Genel Otomasyon"} - ${data.company || data.fullName}`
    );
    const body = encodeURIComponent(
      `AS MAKİNA OTOMASYON - PROJE GÖRÜŞME TALEBİ\n` +
      `--------------------------------------------------\n` +
      `Ad Soyad : ${data.fullName}\n` +
      `Firma    : ${data.company || "Belirtilmedi"}\n` +
      `E-posta  : ${data.email}\n` +
      `Telefon  : ${data.phone || "Belirtilmedi"}\n` +
      `Hizmet   : ${data.service}\n` +
      `--------------------------------------------------\n` +
      `Proje veya Talep Açıklaması:\n${data.message}\n`
    );

    if (feedback) {
      feedback.innerHTML =
        `<strong>Proje talebiniz hazırlandı!</strong> E-posta istemciniz açılıyor. ` +
        `Alternatif olarak doğrudan <a href="mailto:${SITE_CONFIG.contact.email}?subject=${subject}&body=${body}" style="color:var(--gold);text-decoration:underline;font-weight:700;">buraya tıklayarak e-postayı gönderebilir</a> veya yanındaki WhatsApp butonuyla iletebilirsiniz.`;
      feedback.classList.add("is-visible");
    }

    window.location.href = `mailto:${SITE_CONFIG.contact.email}?subject=${subject}&body=${body}`;
  });

  if (whatsappTrigger) {
    whatsappTrigger.addEventListener("click", () => {
      const data = buildSummaryData();
      const text = encodeURIComponent(
        `Merhaba As Makina Otomasyon,\n\n` +
        `*Ad Soyad:* ${data.fullName || "-"}\n` +
        `*Firma:* ${data.company || "-"}\n` +
        `*İlgilenilen Hizmet:* ${data.service || "Otomasyon Çözümleri"}\n` +
        `*Proje Özeti:* ${data.message || "Yeni bir otomasyon projesi hakkında görüşmek istiyoruz."}`
      );
      window.open(`https://wa.me/${SITE_CONFIG.contact.whatsappNumber}?text=${text}`, "_blank", "noopener");
    });
  }
}

/**
 * 6. Footer Yıl Güncellemesi
 */
function initCurrentYear() {
  const yearEls = document.querySelectorAll("[data-current-year]");
  const year = new Date().getFullYear();
  yearEls.forEach((el) => {
    el.textContent = String(year);
  });
}
