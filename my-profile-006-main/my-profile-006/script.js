// ==========================================================================
// MY DEVELOPER PORTFOLIO 2.0 - JAVASCRIPT LOGIC
// ฐรนิดา สระทองแอ่น (ฌาน) - รหัสนักศึกษา: 68219010006
// ==========================================================================

// --------------------------------------------------------------------------
// ส่วนที่ 1: ระบบข้อความต้อนรับผู้เข้าชม (Personalized Welcome) [ระบบเดิม]
// --------------------------------------------------------------------------
// ดึง Element ที่ใช้แสดงผลข้อความต้อนรับบนหน้าเว็บไซต์
const welcomeText = document.getElementById("welcomeText");
const changeNameBtn = document.getElementById("changeNameBtn");

// 1.3 ฟังก์ชันแสดงข้อความต้อนรับบนหน้าเว็บไซต์
function displayWelcomeMessage(name) {
  if (welcomeText) {
    if (name && name.trim() !== "") {
      // แสดงข้อความต้อนรับ เช่น "ยินดีต้อนรับคุณ ... เข้าสู่เว็บไซต์ Portfolio ของฉัน"
      welcomeText.textContent = `ยินดีต้อนรับคุณ ${name.trim()} เข้าสู่เว็บไซต์ Portfolio ของฉัน`;
    } else {
      // กรณีผู้ใช้กด Cancel หรือไม่ได้กรอกชื่อ ให้มีข้อความต้อนรับเริ่มต้น
      welcomeText.textContent = "ยินดีต้อนรับคุณผู้เยี่ยมชม เข้าสู่เว็บไซต์ Portfolio ของฉัน";
    }
  }
}

// 1.1 ใช้ prompt() รับชื่อผู้เข้าชมเว็บไซต์เฉพาะหน้าหลักที่มีส่วนต้อนรับ
if (welcomeText) {
  let visitorName = prompt("กรุณากรอกชื่อของคุณเพื่อเข้าชมเว็บไซต์ Portfolio:");
  // เรียกใช้เพื่อแสดงผลบนหน้าเว็บไซต์ทันที
  displayWelcomeMessage(visitorName);

  // เพิ่มความสามารถให้ผู้ใช้กดปุ่มแก้ไขชื่อเพื่อทดสอบ prompt() ได้อีกครั้ง
  if (changeNameBtn) {
    changeNameBtn.addEventListener("click", function () {
      let newName = prompt("กรุณากรอกชื่อของคุณใหม่:");
      if (newName !== null) {
        visitorName = newName;
        displayWelcomeMessage(visitorName);
      }
    });
  }
}


// --------------------------------------------------------------------------
// ส่วนที่ 2: ระบบประมาณการค่าบริการพัฒนาเว็บไซต์ (Website Cost Estimator) [ระบบเดิม]
// --------------------------------------------------------------------------
// 2.1 กำหนดราคาค่าพัฒนาเว็บไซต์หน้าละ 500 บาท
const PRICE_PER_PAGE = 500;

// ดึง Element สำหรับปุ่มและการแสดงผลบนหน้าเว็บไซต์
const calculateCostBtn = document.getElementById("calculateCostBtn");
const pageCountResult = document.getElementById("pageCountResult");
const totalCostResult = document.getElementById("totalCostResult");
const costSummaryText = document.getElementById("costSummaryText");

// ฟังก์ชันคำนวณและแสดงผลค่าบริการ
function calculateWebsiteCost() {
  // 2.2 ใช้ prompt() รับจำนวนหน้าที่ต้องการ
  let inputPages = prompt("กรุณากรอกจำนวนหน้าที่ต้องการพัฒนาเว็บไซต์ (คิดราคาหน้าละ 500 บาท):");

  // กรณีผู้ใช้กด Cancel ไม่ต้องประมวลผลต่อ
  if (inputPages === null) {
    return;
  }

  // 2.3 ใช้ Number() แปลงข้อมูลเป็นตัวเลข
  let pageCount = Number(inputPages);

  // ตรวจสอบความถูกต้องของข้อมูล (ต้องเป็นตัวเลขที่ถูกต้องและมากกว่า 0)
  if (isNaN(pageCount) || pageCount <= 0 || !Number.isInteger(pageCount)) {
    alert("⚠️ ข้อผิดพลาด: กรุณากรอกจำนวนหน้าเป็นตัวเลขจำนวนเต็มที่มากกว่า 0 ค่ะ");
    return;
  }

  // 2.4 คำนวณค่าบริการทั้งหมด (จำนวนหน้า × 500)
  let totalCost = pageCount * PRICE_PER_PAGE;

  // 2.5 แสดงจำนวนหน้าและค่าบริการรวมบนหน้าเว็บไซต์
  if (pageCountResult) {
    pageCountResult.textContent = `${pageCount.toLocaleString()} หน้า`;
  }
  if (totalCostResult) {
    totalCostResult.textContent = `${totalCost.toLocaleString()} บาท`;
  }
  if (costSummaryText) {
    costSummaryText.innerHTML = `✅ <strong>สรุปรายการ:</strong> พัฒนาเว็บไซต์จำนวน <strong>${pageCount} หน้า</strong> (อัตราหน้าละ 500 บาท) ค่าบริการรวมทั้งสิ้น <span class="summary-total-highlight">${totalCost.toLocaleString()} บาท</span>`;
  }
}

// ผูกเหตุการณ์เมื่อผู้ใช้คลิกปุ่มประมาณการค่าบริการ
if (calculateCostBtn) {
  calculateCostBtn.addEventListener("click", calculateWebsiteCost);
}

// ปุ่มทักทายเดิม
const greetingBtn = document.getElementById("greetingBtn");
const greetingMessage = document.getElementById("greetingMessage");

if (greetingBtn && greetingMessage) {
  greetingBtn.addEventListener("click", function () {
    greetingMessage.textContent = "สวัสดีฮ้าฟฟ ยินดีที่ได้รู้จัก!";
  });
}


// ==========================================================================
// FEATURE 01: PROJECT FILTER (ระบบกรองผลงานตามหมวดหมู่)
// ==========================================================================
const filterBtns = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

if (filterBtns.length > 0 && projectCards.length > 0) {
  filterBtns.forEach(btn => {
    btn.addEventListener("click", function () {
      // เอาคลาส active ออกจากปุ่มเดิมทั้งหมด และใส่ให้ปุ่มที่ถูกคลิก
      filterBtns.forEach(b => b.classList.remove("active"));
      this.classList.add("active");

      const filterValue = this.getAttribute("data-filter");

      projectCards.forEach(card => {
        const cardCategory = card.getAttribute("data-category");
        if (filterValue === "all" || cardCategory === filterValue) {
          card.style.display = "flex";
        } else {
          card.style.display = "none";
        }
      });
    });
  });
}


// ==========================================================================
// FEATURE 02: CONTACT FORM WITH VALIDATION (แบบฟอร์มติดต่อพร้อมตรวจสอบข้อมูล)
// ==========================================================================
const contactForm = document.getElementById("contactForm");
const contactName = document.getElementById("contactName");
const contactEmail = document.getElementById("contactEmail");
const contactMessage = document.getElementById("contactMessage");
const contactFormAlert = document.getElementById("contactFormAlert");

const nameFeedback = document.getElementById("nameFeedback");
const emailFeedback = document.getElementById("emailFeedback");
const messageFeedback = document.getElementById("messageFeedback");

// ฟังก์ชันตรวจสอบรูปแบบอีเมลด้วย Regular Expression
function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

// ฟังก์ชันล้างข้อผิดพลาดของช่องกรอก
function clearFieldError(input, feedbackEl) {
  input.classList.remove("is-invalid");
  if (feedbackEl) {
    feedbackEl.textContent = "";
    feedbackEl.classList.remove("show");
  }
}

// ฟังก์ชันแสดงข้อผิดพลาดของช่องกรอก
function setFieldError(input, feedbackEl, message) {
  input.classList.add("is-invalid");
  input.classList.remove("is-valid");
  if (feedbackEl) {
    feedbackEl.textContent = message;
    feedbackEl.classList.add("show");
  }
}

// ผูก Real-time input listener เพื่อให้ความรู้สึกตอบสนองทันที (UX Friendly)
if (contactName) {
  contactName.addEventListener("input", () => {
    if (contactName.value.trim().length >= 2) {
      clearFieldError(contactName, nameFeedback);
      contactName.classList.add("is-valid");
    }
  });
}

if (contactEmail) {
  contactEmail.addEventListener("input", () => {
    if (isValidEmail(contactEmail.value.trim())) {
      clearFieldError(contactEmail, emailFeedback);
      contactEmail.classList.add("is-valid");
    }
  });
}

if (contactMessage) {
  contactMessage.addEventListener("input", () => {
    if (contactMessage.value.trim().length >= 5) {
      clearFieldError(contactMessage, messageFeedback);
      contactMessage.classList.add("is-valid");
    }
  });
}

// จัดการการส่งฟอร์ม (Form Submission)
if (contactForm) {
  contactForm.addEventListener("submit", function (e) {
    e.preventDefault(); // ป้องกันการ reload หน้าเว็บ

    let isValid = true;
    const nameVal = contactName.value.trim();
    const emailVal = contactEmail.value.trim();
    const messageVal = contactMessage.value.trim();

    // 1. ตรวจสอบชื่อ
    if (nameVal === "") {
      setFieldError(contactName, nameFeedback, "⚠️ กรุณากรอกชื่อ-นามสกุลของคุณ");
      isValid = false;
    } else if (nameVal.length < 2) {
      setFieldError(contactName, nameFeedback, "⚠️ ชื่อต้องมีความยาวอย่างน้อย 2 ตัวอักษร");
      isValid = false;
    } else {
      clearFieldError(contactName, nameFeedback);
      contactName.classList.add("is-valid");
    }

    // 2. ตรวจสอบอีเมล
    if (emailVal === "") {
      setFieldError(contactEmail, emailFeedback, "⚠️ กรุณากรอกอีเมลของคุณ");
      isValid = false;
    } else if (!isValidEmail(emailVal)) {
      setFieldError(contactEmail, emailFeedback, "⚠️ รูปแบบอีเมลไม่ถูกต้อง (เช่น name@example.com)");
      isValid = false;
    } else {
      clearFieldError(contactEmail, emailFeedback);
      contactEmail.classList.add("is-valid");
    }

    // 3. ตรวจสอบข้อความ
    if (messageVal === "") {
      setFieldError(contactMessage, messageFeedback, "⚠️ กรุณากรอกข้อความที่ต้องการติดต่อ");
      isValid = false;
    } else if (messageVal.length < 5) {
      setFieldError(contactMessage, messageFeedback, "⚠️ ข้อความต้องมีความยาวอย่างน้อย 5 ตัวอักษร");
      isValid = false;
    } else {
      clearFieldError(contactMessage, messageFeedback);
      contactMessage.classList.add("is-valid");
    }

    // หากข้อมูลถูกต้องครบถ้วน
    if (isValid) {
      // แสดงข้อความแจ้งเตือนผลลัพธ์
      if (contactFormAlert) {
        contactFormAlert.className = "contact-alert success";
        contactFormAlert.innerHTML = `
          <strong>🎉 ส่งข้อความสำเร็จเรียบร้อย!</strong><br>
          ขอบคุณค่ะคุณ <strong>${nameVal}</strong> สำหรับข้อความทักทาย/ติดต่องาน<br>
          ระบบได้บันทึกข้อมูลเรียบร้อยแล้ว และฉันจะติดต่อกลับไปยังอีเมล <strong>${emailVal}</strong> โดยเร็วที่สุดค่ะ ✨
        `;
        contactFormAlert.style.display = "block";
        contactFormAlert.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }

      // รีเซ็ตฟอร์ม
      contactForm.reset();
      [contactName, contactEmail, contactMessage].forEach(input => {
        input.classList.remove("is-valid");
      });
    }
  });
}


// ==========================================================================
// FEATURE 03: DARK MODE (ระบบสลับ Light Mode และ Dark Mode)
// ==========================================================================
const themeToggleBtn = document.getElementById("themeToggleBtn");
const themeIcon = themeToggleBtn ? themeToggleBtn.querySelector(".theme-icon") : null;
const themeText = themeToggleBtn ? themeToggleBtn.querySelector(".theme-text") : null;

// ฟังก์ชันอัปเดตหน้าตาปุ่มสลับธีม
function updateThemeUI(isDark) {
  if (isDark) {
    document.body.classList.add("dark-mode");
    if (themeIcon) themeIcon.textContent = "☀️";
    if (themeText) themeText.textContent = "โหมดสว่าง";
  } else {
    document.body.classList.remove("dark-mode");
    if (themeIcon) themeIcon.textContent = "🌙";
    if (themeText) themeText.textContent = "โหมดมืด";
  }
}

// ตรวจสอบค่าธีมที่บันทึกไว้ใน localStorage หรือค่าเริ่มต้น
const currentSavedTheme = localStorage.getItem("portfolio_theme");
if (currentSavedTheme === "dark") {
  updateThemeUI(true);
} else {
  updateThemeUI(false);
}

// จัดการ Event เมื่อกดปุ่มสลับธีม
if (themeToggleBtn) {
  themeToggleBtn.addEventListener("click", function () {
    const isCurrentlyDark = document.body.classList.contains("dark-mode");
    const newThemeState = !isCurrentlyDark;
    
    updateThemeUI(newThemeState);
    localStorage.setItem("portfolio_theme", newThemeState ? "dark" : "light");
  });
}


// ==========================================================================
// FEATURE 04: PROJECT DETAILS MODAL (ระบบแสดงรายละเอียดผลงานแบบป๊อปอัป)
// ==========================================================================
const projectData = {
  1: {
    title: "My Developer Profile & Portfolio",
    category: "💻 Web Project",
    img: "project_preview.png",
    alt: "ภาพโปรเจกต์ My Developer Profile & Portfolio",
    description: "เว็บไซต์แนะนำตัวและแฟ้มสะสมผลงานส่วนตัวของนักพัฒนา ออกแบบด้วย Semantic HTML5 ตกแต่งด้วย CSS3 สไตล์ Pastel Theme ที่สบายตา และเพิ่มลูกเล่นการมีปฏิสัมพันธ์ด้วย JavaScript เช่น ระบบทักทายผู้ใช้ ระบบคำนวณค่าบริการ และโหมดมืด",
    features: [
      "Semantic HTML5 ถูกต้องตามมาตรฐานและหลักการเข้าถึงเว็บ",
      "การจัดสไตล์ Responsive Web Design รองรับทั้งจอมือถือ แท็บเล็ต และคอมพิวเตอร์",
      "ระบบ Personalized Welcome และข้อความตอบรับแบบไดนามิก",
      "ฟังก์ชันคำนวณค่าบริการและรายงานสรุปยอดค่าใช้จ่ายแบบทันที"
    ],
    techStack: ["HTML5", "CSS3", "JavaScript", "Responsive Design"]
  },
  2: {
    title: "Website Cost Estimator",
    category: "🧮 Interactive Tool",
    img: "", // ใช้อิโมจิและการ์ด fallback
    alt: "Cost Estimator App",
    description: "ระบบจำลองการคำนวณและประมาณการงบประมาณค่าบริการพัฒนาเว็บไซต์ตามจำนวนหน้าที่ต้องการ ออกแบบมาเพื่อเพิ่มความสะดวกและโปร่งใสในการประเมินราคาแก่ผู้ว่าจ้าง",
    features: [
      "รับข้อมูลผ่านระบบโต้ตอบ prompt() และการควบคุม DOM",
      "คำนวณค่าบริการอัตโนมัติตามเรทอัตราหน้าละ 500 บาท",
      "มีระบบตรวจสอบความถูกต้องของข้อมูล (Data Validation) ป้องกันค่าว่างหรือข้อมูลที่ไม่ใช่ตัวเลข",
      "แสดงผลลัพธ์พร้อมจัดรูปแบบตัวเลขด้วย toLocaleString() อย่างสวยงาม"
    ],
    techStack: ["JavaScript", "DOM API", "Number Validation", "CSS3"]
  },
  3: {
    title: "Student Activity & Task Tracker",
    category: "💻 Web Project",
    img: "IMG_20260516_215430_845(1).jpg",
    alt: "ภาพโปรเจกต์ Student Activity Tracker",
    description: "เว็บแอปพลิเคชันสำหรับนักเรียนนักศึกษาในการบันทึกกิจกรรมและติดตามสถานะงานที่ได้รับมอบหมายในแต่ละรายวิชา ช่วยจัดลำดับความสำคัญของงานและเพิ่มประสิทธิภาพการเรียน",
    features: [
      "ระบบเพิ่ม แก้ไข และทำเครื่องหมายงานที่ทำสำเร็จแล้ว",
      "จัดกลุ่มงานตามระดับความสำคัญและกำหนดวันส่ง",
      "สรุปความคืบหน้าของงานทั้งหมดในรูปแบบ Dashboard",
      "ออกแบบด้วย CSS Grid เพื่อการแสดงผลที่ยืดหยุ่นและชัดเจน"
    ],
    techStack: ["HTML5", "CSS Grid", "JavaScript", "Local Storage"]
  },
  4: {
    title: "Pastel Dream UI Design System",
    category: "🎨 UI/UX Design",
    img: "",
    alt: "UI/UX Design Kit",
    description: "ชุดแนวทางการออกแบบ UI และ Component Library ในโทนสีชมพูพาสเทล ให้ความรู้สึกเป็นมิตร อบอุ่น และทันสมัย เหมาะสำหรับแอปพลิเคชันหรือพอร์ตโฟลิโอสำหรับสายครีเอทีฟและนักพัฒนายุคใหม่",
    features: [
      "กำหนดชุดพาเลทสี (Color Palette) และระดับสีคู่ตรงข้ามที่ผ่านเกณฑ์ Contrast Accessibility",
      "ชุดคอมโพเนนต์พื้นฐาน เช่น ปุ่ม การ์ด ฟอร์ม และป๊อปอัปโมดอล",
      "รองรับทั้ง Light Theme และ Dark Theme ด้วย CSS Custom Properties",
      "ระบบ Typography ที่ใช้ฟอนต์ Prompt เหมาะกับคอนเทนต์ภาษาไทย"
    ],
    techStack: ["Design System", "CSS Variables", "Figma", "Accessibility"]
  }
};

const projectModal = document.getElementById("projectModal");
const modalContent = document.getElementById("modalContent");
const modalCloseBtn = document.getElementById("modalCloseBtn");
const modalBackdrop = document.getElementById("modalBackdrop");
const detailBtns = document.querySelectorAll(".btn-view-details");

// ฟังก์ชันเปิด Modal พร้อมโหลดข้อมูล
function openProjectModal(projectId) {
  const data = projectData[projectId];
  if (!data || !modalContent) return;

  let imageHtml = "";
  if (data.img) {
    imageHtml = `
      <div class="modal-img-wrapper">
        <img src="${data.img}" alt="${data.alt}">
      </div>
    `;
  } else {
    imageHtml = `
      <div class="modal-img-wrapper project-img-placeholder ${projectId === "4" ? "design-theme" : ""}">
        <div class="project-badge-icon">${projectId === "2" ? "🧮" : "🎨"}</div>
        <span class="placeholder-tag">${data.title}</span>
      </div>
    `;
  }

  const featuresListHtml = data.features
    .map(feat => `<li>${feat}</li>`)
    .join("");

  const techStackHtml = data.techStack
    .map(tech => `<span>${tech}</span>`)
    .join("");

  modalContent.innerHTML = `
    ${imageHtml}
    <span class="modal-badge">${data.category}</span>
    <h3 class="modal-title">${data.title}</h3>
    <p class="modal-desc">${data.description}</p>
    
    <div class="modal-section-title">✨ จุดเด่นและฟังก์ชันสำคัญ:</div>
    <ul class="modal-features-list">
      ${featuresListHtml}
    </ul>

    <div class="modal-section-title">🛠️ เทคโนโลยีที่ใช้:</div>
    <div class="tech-stack modal-tech-stack">
      ${techStackHtml}
    </div>

    <div class="modal-actions">
      <button type="button" class="modal-close-action-btn" id="modalCloseActionBtn">ปิดหน้าต่าง</button>
    </div>
  `;

  // ผูก Event ปุ่มปิดภายในเนื้อหา
  const innerCloseBtn = document.getElementById("modalCloseActionBtn");
  if (innerCloseBtn) {
    innerCloseBtn.addEventListener("click", closeProjectModal);
  }

  // แสดง Modal และล็อก scroll หน้าจอ
  if (projectModal) {
    projectModal.classList.add("active");
    projectModal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
  }
}

// ฟังก์ชันปิด Modal
function closeProjectModal() {
  if (projectModal) {
    projectModal.classList.remove("active");
    projectModal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
  }
}

// ผูก Event กับปุ่มดูรายละเอียดทุกปุ่ม
if (detailBtns.length > 0) {
  detailBtns.forEach(btn => {
    btn.addEventListener("click", function () {
      const pid = this.getAttribute("data-project");
      openProjectModal(pid);
    });
  });
}

// ปิดเมื่อคลิกปุ่ม Close (กากบาท) หรือคลิกที่ฉากหลัง (Backdrop)
if (modalCloseBtn) {
  modalCloseBtn.addEventListener("click", closeProjectModal);
}

if (modalBackdrop) {
  modalBackdrop.addEventListener("click", closeProjectModal);
}

// ปิดเมื่อกดปุ่ม Escape บนคีย์บอร์ด
window.addEventListener("keydown", function (e) {
  if (e.key === "Escape" && projectModal && projectModal.classList.contains("active")) {
    closeProjectModal();
  }
});


// ==========================================================================
// FEATURE 05: REGISTER FORM (ระบบหน้าแบบฟอร์มสมัครสมาชิก)
// ==========================================================================
const registerForm = document.getElementById("registerForm");
const registerFormAlert = document.getElementById("registerFormAlert");
const regPasswordInput = document.getElementById("regPassword");
const togglePasswordBtn = document.getElementById("togglePasswordBtn");

function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

if (togglePasswordBtn && regPasswordInput) {
  togglePasswordBtn.addEventListener("click", function () {
    const isPassword = regPasswordInput.type === "password";
    regPasswordInput.type = isPassword ? "text" : "password";
    togglePasswordBtn.textContent = isPassword ? "🙈" : "👁️";
  });
}

if (registerForm) {
  registerForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const fullName = document.getElementById("fullName").value.trim();
    const email = document.getElementById("regEmail").value.trim();
    const phone = document.getElementById("regPhone").value.trim();
    const birthDate = document.getElementById("birthDate").value;
    const educationLevel = document.getElementById("educationLevel").value;
    const genderRadio = registerForm.querySelector('input[name="gender"]:checked');
    const gender = genderRadio ? genderRadio.value : "-";

    const selectedHobbies = Array.from(
      registerForm.querySelectorAll('input[name="hobbies"]:checked')
    ).map(cb => cb.value);
    const hobbiesText = selectedHobbies.length > 0 ? selectedHobbies.join(", ") : "ไม่ได้ระบุ";

    if (registerFormAlert) {
      registerFormAlert.className = "contact-alert success";
      registerFormAlert.innerHTML = `
        <strong>🎉 สมัครสมาชิกสำเร็จเรียบร้อย!</strong><br>
        ยินดีต้อนรับคุณ <strong>${escapeHtml(fullName)}</strong> เข้าสู่สมาชิกของ Chan.Portfolio ✨
        <ul class="register-summary-list">
          <li>📧 <strong>อีเมล:</strong> ${escapeHtml(email)}</li>
          <li>📱 <strong>เบอร์โทรศัพท์:</strong> ${escapeHtml(phone)}</li>
          <li>🎂 <strong>วันเดือนปีเกิด:</strong> ${escapeHtml(birthDate)}</li>
          <li>👤 <strong>เพศ:</strong> ${escapeHtml(gender)}</li>
          <li>🎨 <strong>งานอดิเรก:</strong> ${escapeHtml(hobbiesText)}</li>
          <li>🎓 <strong>ระดับการศึกษา:</strong> ${escapeHtml(educationLevel)}</li>
        </ul>
      `;
      registerFormAlert.style.display = "block";
      registerFormAlert.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }

    registerForm.reset();
    if (regPasswordInput && togglePasswordBtn) {
      regPasswordInput.type = "password";
      togglePasswordBtn.textContent = "👁️";
    }
  });

  registerForm.addEventListener("reset", function () {
    if (registerFormAlert) {
      registerFormAlert.style.display = "none";
      registerFormAlert.innerHTML = "";
    }
    if (regPasswordInput && togglePasswordBtn) {
      regPasswordInput.type = "password";
      togglePasswordBtn.textContent = "👁️";
    }
  });
}
