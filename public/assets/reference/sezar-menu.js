
(function () {
  "use strict";

  // جلوگیری از اجرای چندباره منو
  if (document.getElementById("sezar-menu-button")) return;

  const pages = [
    {
      title: "صفحات اصلی",
      links: [
        ["صفحه اصلی", "/"],
        ["ژورنال مدل مو مردانه", "/mod.html"],
        ["اسم مدل مو با عکس", "/mod2.html"],
        ["رنگ مو مردانه", "/modcolor.html"],
        ["مدل موهای اسپرت", "/hairstyle-journal.html"]
      ]
    },
    {
      title: "مجله و مقالات",
      links: [
        ["مجله سزار", "/Mag/magazine.html"],
        ["مدل مو بازکات", "/Mag/magazine-buzzcut.html"],
        ["مدل مو فشن", "/Mag/fashion-hair.html"],
        ["پودر تاپیک مو", "/Mag/hairtapic.html"],
        ["مدل مو تیپر فید", "/Mag/taper-fade.html"],
        ["پروتز مو", "/Mag/hairorotez.html"],
        ["مدل مو مولت", "/Mag/mullet.html"],
        ["تشریفات", "/Mag/tashrifat.html"]
      ]
    },
    {
      title: "خدمات و معرفی سزار",
      links: [
        ["معرفی بهترین آرایشگاه", "/behtarin.html"],
        ["کاشت مو", "/best.html"],
        ["کاشت مو در ایران", "/hair-transplant-in-iran.html"],
        ["شعبه کیش", "/kish.html"],
        ["رزرو وقت و تماس", "/sezar.html"],
        ["محصولات و حالت‌دهنده مو", "/Shop.html"],
        ["درباره سزار", "/about.html"],
        ["راه‌اندازی آرایشگاه", "/barbershop-consulting.html"]
      ]
    }
  ];

  const css = `
    #sezar-menu-button {
      position: fixed;
      left: 16px;
      bottom: 18px;
      z-index: 10000;
      border: 1px solid #444;
      border-radius: 50px;
      background: #171717;
      color: #fff;
      padding: 15px 23px;
      font: bold 17px Tahoma, sans-serif;
      cursor: pointer;
      box-shadow: 0 4px 16px rgba(0,0,0,.4);
      -webkit-tap-highlight-color: transparent;
    }

    #sezar-menu-overlay {
      position: fixed;
      inset: 0;
      z-index: 10001;
      background: rgba(0,0,0,.65);
      opacity: 0;
      visibility: hidden;
      transition: opacity .25s, visibility .25s;
    }

    #sezar-menu-overlay.sezar-open {
      opacity: 1;
      visibility: visible;
    }

    #sezar-menu-panel {
      position: fixed;
      top: 0;
      right: 0;
      width: min(340px, 88vw);
      height: 100vh;
      height: 100dvh;
      z-index: 10002;
      background: #151515;
      color: #fff;
      transform: translateX(105%);
      visibility: hidden;
      transition: transform .28s ease, visibility .28s;
      display: flex;
      flex-direction: column;
      font-family: Tahoma, sans-serif;
      box-shadow: -5px 0 25px rgba(0,0,0,.4);
    }

    #sezar-menu-panel.sezar-open {
      transform: translateX(0);
      visibility: visible;
    }

    .sezar-menu-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 19px 17px;
      border-bottom: 1px solid #333;
      flex-shrink: 0;
    }

    .sezar-menu-brand {
      font-size: 19px;
      font-weight: bold;
      letter-spacing: 1px;
    }

    .sezar-menu-subtitle {
      display: block;
      font-size: 11px;
      color: #aaa;
      margin-top: 5px;
    }

    #sezar-menu-close {
      width: 40px;
      height: 40px;
      border: 0;
      border-radius: 10px;
      background: #292929;
      color: #fff;
      font-size: 25px;
      cursor: pointer;
    }

    .sezar-menu-content {
      overflow-y: auto;
      padding: 12px 15px 30px;
      overscroll-behavior: contain;
      -webkit-overflow-scrolling: touch;
    }

    .sezar-menu-group {
      margin-bottom: 12px;
      border: 1px solid #303030;
      border-radius: 11px;
      overflow: hidden;
      background: #1c1c1c;
    }

    .sezar-menu-group-title {
      width: 100%;
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 15px 13px;
      border: 0;
      background: transparent;
      color: #fff;
      font: bold 14px Tahoma, sans-serif;
      text-align: right;
      cursor: pointer;
    }

    .sezar-menu-arrow {
      color: #aaa;
      transition: transform .2s;
    }

    .sezar-menu-group.active .sezar-menu-arrow {
      transform: rotate(-90deg);
    }

    .sezar-menu-links {
      display: none;
      padding: 0 10px 10px;
    }

    .sezar-menu-group.active .sezar-menu-links {
      display: block;
    }

    .sezar-menu-links a {
      display: block;
      padding: 12px 10px;
      margin-top: 4px;
      border-radius: 7px;
      color: #eee;
      background: #252525;
      text-decoration: none;
      font: 13px Tahoma, sans-serif;
      line-height: 1.8;
      text-align: right;
    }

    .sezar-menu-links a:active {
      background: #333;
      color: #72c77b;
    }

    .sezar-menu-reserve {
      display: block;
      margin-top: 15px;
      padding: 14px;
      background: #176c35;
      border-radius: 9px;
      text-align: center;
      color: white !important;
      font-weight: bold !important;
      text-decoration: none !important;
    }

    #sezar-menu-button:focus-visible,
    #sezar-menu-panel button:focus-visible,
    #sezar-menu-panel a:focus-visible {
      outline: 2px solid #72c77b;
      outline-offset: 3px;
    }

    body.sezar-menu-lock {
      overflow: hidden;
    }

    @media (min-width: 769px) {
      #sezar-menu-button {
        left: 25px;
        bottom: 25px;
      }
    }

    @media (prefers-reduced-motion: reduce) {
      #sezar-menu-panel,
      #sezar-menu-overlay,
      .sezar-menu-arrow {
        transition: none;
      }
    }
  `;

  function initMenu() {

    // اگر منوی JS قبلاً ساخته شده باشد، کاری انجام نده
    if (document.getElementById("sezar-menu-button")) return;

    const style = document.createElement("style");
    style.id = "sezar-menu-style";
    style.textContent = css;
    document.head.appendChild(style);

    // دکمه باز کردن منو
    const button = document.createElement("button");
    button.id = "sezar-menu-button";
    button.type = "button";
    button.textContent = "☰ منوی سایت";
    button.setAttribute("aria-label", "باز کردن منوی سایت");
    button.setAttribute("aria-expanded", "false");
    button.setAttribute("aria-controls", "sezar-menu-panel");

    // پس زمینه
    const overlay = document.createElement("div");
    overlay.id = "sezar-menu-overlay";

    // پنل منو
    const panel = document.createElement("nav");
    panel.id = "sezar-menu-panel";
    panel.setAttribute("aria-label", "منوی سایت");
    panel.setAttribute("aria-hidden", "true");

    // سربرگ
    const header = document.createElement("div");
    header.className = "sezar-menu-header";

    const brandBox = document.createElement("div");

    const brand = document.createElement("div");
    brand.className = "sezar-menu-brand";
    brand.textContent = "SEZAR";

    const subtitle = document.createElement("span");
    subtitle.className = "sezar-menu-subtitle";
    subtitle.textContent = "آرایشگاه مردانه سزار";

    brandBox.appendChild(brand);
    brandBox.appendChild(subtitle);

    const closeButton = document.createElement("button");
    closeButton.id = "sezar-menu-close";
    closeButton.type = "button";
    closeButton.textContent = "×";
    closeButton.setAttribute("aria-label", "بستن منو");

    header.appendChild(brandBox);
    header.appendChild(closeButton);

    // محتوای منو
    const content = document.createElement("div");
    content.className = "sezar-menu-content";

    pages.forEach(function (group, index) {

      const section = document.createElement("div");
      section.className = "sezar-menu-group";

      if (index === 0) {
        section.classList.add("active");
      }

      const title = document.createElement("button");
      title.type = "button";
      title.className = "sezar-menu-group-title";
      title.setAttribute("aria-expanded", String(index === 0));

      const titleText = document.createElement("span");
      titleText.textContent = group.title;

      const arrow = document.createElement("span");
      arrow.className = "sezar-menu-arrow";
      arrow.textContent = "❮";

      title.appendChild(titleText);
      title.appendChild(arrow);

      const links = document.createElement("div");
      links.className = "sezar-menu-links";

      group.links.forEach(function (item) {

        const link = document.createElement("a");
        link.href = item[1];
        link.textContent = item[0];

        links.appendChild(link);
      });

      title.addEventListener("click", function () {

        const isOpen = section.classList.toggle("active");

        title.setAttribute("aria-expanded", String(isOpen));

      });

      section.appendChild(title);
      section.appendChild(links);

      content.appendChild(section);

    });

    // رزرو وقت
    const reserve = document.createElement("a");
    reserve.href = "/sezar.html";
    reserve.className = "sezar-menu-reserve";
    reserve.textContent = "📅 رزرو وقت در سزار";

    content.appendChild(reserve);

    panel.appendChild(header);
    panel.appendChild(content);

    // افزودن منوی مستقل به صفحه
    document.body.appendChild(button);
    document.body.appendChild(overlay);
    document.body.appendChild(panel);

    // باز کردن منو
    function openMenu() {

      overlay.classList.add("sezar-open");
      panel.classList.add("sezar-open");

      document.body.classList.add("sezar-menu-lock");

      button.setAttribute("aria-expanded", "true");
      panel.setAttribute("aria-hidden", "false");

      closeButton.focus();

    }

    // بستن منو
    function closeMenu() {

      if (!panel.classList.contains("sezar-open")) return;

      overlay.classList.remove("sezar-open");
      panel.classList.remove("sezar-open");

      document.body.classList.remove("sezar-menu-lock");

      button.setAttribute("aria-expanded", "false");
      panel.setAttribute("aria-hidden", "true");

      button.focus();

    }

    button.addEventListener("click", openMenu);
    closeButton.addEventListener("click", closeMenu);
    overlay.addEventListener("click", closeMenu);

    // بستن با کلید Escape
    document.addEventListener("keydown", function (event) {

      if (
        event.key === "Escape" &&
        panel.classList.contains("sezar-open")
      ) {
        closeMenu();
      }

    });

  }

  if (document.readyState === "loading") {

    document.addEventListener("DOMContentLoaded", initMenu, { once: true });

  } else {

    initMenu();

  }

})();
