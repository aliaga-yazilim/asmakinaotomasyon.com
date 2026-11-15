/**
 * AS MAKİNA OTOMASYON - ORTAK HEADER & FOOTER LAYOUT COMPONENT MODÜLÜ
 * Tüm sayfalarda tekrarlanan Header ve Footer yapılarının tek noktadan güncellenebilmesini sağlar.
 */

export function getHeaderTemplate(activePage = "index.html") {
  const navItems = [
    { href: "index.html", label: "Ana Sayfa" },
    { href: "referanslarimiz.html", label: "Referanslarımız" },
    { href: "calismalarimiz.html", label: "Çalışmalarımız" },
    { href: "iletisim.html", label: "İletişim" }
  ];

  const linksHtml = navItems
    .map((item) => {
      const isActive = item.href === activePage;
      return `<li><a href="${item.href}" class="nav-link${isActive ? " is-active" : ""}"${isActive ? ' aria-current="page"' : ""}>${item.label}</a></li>`;
    })
    .join("\n          ");

  return `<div class="container header-inner">
      <a href="index.html" class="brand-logo" aria-label="As Makina Otomasyon Ana Sayfa">
        <span class="brand-logo__mark" aria-hidden="true">
          <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M16 48L29.5 16H34.5L48 48H41.8L38.9 40.5H25.1L22.2 48H16ZM27.1 35.2H36.9L32 22.4L27.1 35.2Z" fill="#FFFFFF"/>
            <path d="M20 52H44" stroke="#C9A34A" stroke-width="3" stroke-linecap="round"/>
            <circle cx="49" cy="17" r="3.5" fill="#C9A34A"/>
          </svg>
        </span>
        <span class="brand-logo__text">
          <span class="brand-logo__title">AS MAKİNA</span>
          <span class="brand-logo__subtitle">OTOMASYON</span>
        </span>
      </a>

      <button class="menu-toggle" type="button" aria-label="Menüyü Aç/Kapat" aria-expanded="false" aria-controls="primary-navigation">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
          <path d="M4 7h16M4 12h16M4 17h12"/>
        </svg>
      </button>

      <nav class="main-nav" id="primary-navigation" aria-label="Ana Navigasyon">
        <ul class="nav-list">
          ${linksHtml}
        </ul>
        <div class="header-actions">
          <a href="iletisim.html" class="btn btn--gold btn--sm">
            Projenizi Konuşalım
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </a>
        </div>
      </nav>
    </div>`;
}
