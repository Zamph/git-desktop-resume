document.addEventListener("DOMContentLoaded", () => {
  fetch("navbar.html")
    .then(response => response.text())
    .then(data => {
      // โค้ดเดิมที่ใช้เพิ่ม navbar เข้ามา
      const navContainer = document.createElement("div");
      navContainer.innerHTML = data;
      document.body.insertBefore(navContainer, document.body.firstChild);

      // --- ส่วนจัดการภาษาใหม่ ---
      const savedLang = localStorage.getItem('lang') || 'en';
      let currentLang = savedLang;

      const langSelector = document.querySelector('.language-selector');
      const langDropdown = document.querySelector('.lang-dropdown');
      const currentFlag = document.querySelector('.current-lang .flag-icon');
       const currentLangText = document.querySelector('.current-lang .lang-text');

      // ฟังก์ชันสำหรับเปลี่ยนรูปธง
      function updateFlag(lang) {
        const flagSrc = (lang === 'en') ? 'pic/uk.svg' : 'pic/th.svg';
        const langName = (lang === 'en') ? 'English' : 'ไทย';
        currentFlag.src = flagSrc;
        currentFlag.alt = (lang === 'en') ? 'English Flag' : 'Thai Flag';
        currentLangText.textContent = langName;
      }
      // แสดงธงตามภาษาที่บันทึกไว้ตั้งแต่แรก
      updateFlag(currentLang);

      // เมื่อคลิกที่ธง ให้แสดง/ซ่อน dropdown
      langSelector.addEventListener('click', (e) => {
        e.stopPropagation();
        langDropdown.style.display = (langDropdown.style.display === 'block') ? 'none' : 'block';
      });

      // เมื่อคลิกเลือกภาษาใน dropdown
      langDropdown.querySelectorAll('li').forEach(item => {
        item.addEventListener('click', (e) => {
          // เพิ่มโค้ดบรรทัดนี้เพื่อหยุดการกระจายเหตุการณ์คลิก
          e.stopPropagation();
          
          const newLang = item.getAttribute('data-lang');
          if (newLang !== currentLang) {
            currentLang = newLang;
            fetchAndRenderLanguage(currentLang);
            localStorage.setItem('lang', currentLang);
            updateFlag(currentLang);
          }
          langDropdown.style.display = 'none'; // สั่งปิด
        });
      });
      // --- ส่วนของ jsonเเปลงภาษา fetchAndRenderLanguage ---
      async function fetchAndRenderLanguage(lang) {
        const response = await fetch(`${lang}.json`);
        const data = await response.json();
        const elements = document.querySelectorAll('[data-key]');
        elements.forEach(element => {
          const key = element.getAttribute('data-key');
          if (data[key]) {
            element.innerHTML = data[key];
          }
        });
      }
      fetchAndRenderLanguage(currentLang);

      // โค้ดส่วนจัดการรูปภาพ contact
      const contactLink = document.querySelector('.menu a[href="Contact.html"]');
      const profileImg = document.getElementById('proflie-me');
      const isContactPage = window.location.pathname.includes('Contact.html');
      if (isContactPage && profileImg) {
        profileImg.src = "pic/champ_3.png";
      }
      if (contactLink && profileImg) {
        contactLink.addEventListener('mouseenter', () => {
          profileImg.src = "pic/champ_3.png";
        });
        contactLink.addEventListener('mouseleave', () => {
          if (!isContactPage) {
            profileImg.src = "pic/champ_2.png";
          }
        });
      }
    })
    .catch(error => console.error("Navbar load error:", error));
const cards = document.querySelectorAll(".card");

cards.forEach(card => {
  card.addEventListener("click", () => {
    cards.forEach(c => c.classList.remove("selected"));
    card.classList.add("selected");
  });
});
});