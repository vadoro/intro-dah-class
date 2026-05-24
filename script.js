/**
 * 디지털인문예술입문 인터랙티브 웹사이트 스크립트
 * ( 한림대학교 디지털인문예술전공 - 김용수 교수님 수업 소개 )
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Lucide Icons 초기화
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }

  // ==========================================
  // 2. Header Scroll Effect & Active Nav Link
  // ==========================================
  const header = document.getElementById('main-header');
  const sections = document.querySelectorAll('section');
  const navLinks = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    // Header Blur & Border Toggle
    if (window.scrollY > 20) {
      header.classList.add('header-active');
    } else {
      header.classList.remove('header-active');
    }

    // Scroll Spy for Nav Menu Link Highlight
    let currentSectionId = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 120;
      const sectionHeight = section.clientHeight;
      if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
        currentSectionId = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentSectionId}`) {
        link.classList.add('active');
      }
    });
  });

  // ==========================================
  // 3. Mobile Navigation Menu Toggle
  // ==========================================
  const mobileToggle = document.getElementById('mobile-toggle');
  const navMenu = document.getElementById('nav-menu');
  const toggleIcon = mobileToggle.querySelector('i');

  mobileToggle.addEventListener('click', () => {
    const isExpanded = mobileToggle.getAttribute('aria-expanded') === 'true';
    mobileToggle.setAttribute('aria-expanded', !isExpanded);
    navMenu.classList.toggle('active');
    
    // Icon Toggle (Menu <-> X)
    if (navMenu.classList.contains('active')) {
      mobileToggle.innerHTML = '<i data-lucide="x"></i>';
    } else {
      mobileToggle.innerHTML = '<i data-lucide="menu"></i>';
    }
    lucide.createIcons();
  });

  // Close Menu on Nav Link Click (Mobile)
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (navMenu.classList.contains('active')) {
        navMenu.classList.remove('active');
        mobileToggle.setAttribute('aria-expanded', 'false');
        mobileToggle.innerHTML = '<i data-lucide="menu"></i>';
        lucide.createIcons();
      }
    });
  });

  // ==========================================
  // 4. Grade Calculator Widget Logic
  // ==========================================
  const attendanceInput = document.getElementById('input-attendance');
  const homeworkInput = document.getElementById('input-homework');
  const projectInput = document.getElementById('input-project');
  const checkQuestions = document.getElementById('check-questions');
  const checkPresentations = document.getElementById('check-presentations');
  const checkPeer = document.getElementById('check-peer');

  const attendanceBubble = document.getElementById('attendance-bubble');
  const homeworkBubble = document.getElementById('homework-bubble');
  const projectBubble = document.getElementById('project-bubble');

  const totalScoreElement = document.getElementById('result-total-score');
  const gradeElement = document.getElementById('result-grade');

  function calculateGrade() {
    // 1. Get Values
    const attendance = parseInt(attendanceInput.value) || 0;
    const homework = parseInt(homeworkInput.value) || 0;
    const project = parseInt(projectInput.value) || 0;

    // 2. Update Slider Value Bubbles
    attendanceBubble.textContent = `${attendance}점`;
    homeworkBubble.textContent = `${homework}점`;
    projectBubble.textContent = `${project}점`;

    // 3. Calculate Activities Score (Max 300 points)
    let activities = 0;
    if (checkQuestions.checked) activities += 100;
    if (checkPresentations.checked) activities += 150;
    if (checkPeer.checked) activities += 50;

    // 4. Calculate Final Sum
    let total = attendance + homework + project + activities;
    total = Math.min(Math.max(total, 0), 1000); // Clamp between 0 and 1000

    // 5. Determine Grade
    let grade = 'F';
    if (total >= 950) {
      grade = 'A+';
    } else if (total >= 900) {
      grade = 'A0';
    } else if (total >= 850) {
      grade = 'B+';
    } else if (total >= 800) {
      grade = 'B0';
    } else if (total >= 750) {
      grade = 'C+';
    } else if (total >= 700) {
      grade = 'C0';
    } else if (total >= 600) {
      grade = 'D0';
    } else {
      grade = 'F';
    }

    // 6. Animate Count-up or just display values beautifully
    totalScoreElement.textContent = total;
    gradeElement.textContent = grade;
    
    // Style check labels when active
    updateCheckStyle(checkQuestions, 'lbl-check-q', 'rgba(168, 85, 247, 0.08)', 'rgba(168, 85, 247, 0.2)');
    updateCheckStyle(checkPresentations, 'lbl-check-p', 'rgba(168, 85, 247, 0.08)', 'rgba(168, 85, 247, 0.2)');
    updateCheckStyle(checkPeer, 'lbl-check-peer', 'rgba(168, 85, 247, 0.08)', 'rgba(168, 85, 247, 0.2)');
  }

  function updateCheckStyle(checkbox, labelId, activeBg, activeBorder) {
    const label = document.getElementById(labelId);
    if (checkbox.checked) {
      label.style.background = activeBg;
      label.style.borderColor = activeBorder;
    } else {
      label.style.background = 'rgba(255, 255, 255, 0.015)';
      label.style.borderColor = 'rgba(255, 255, 255, 0.04)';
    }
  }

  // Attach Event Listeners to Inputs
  [attendanceInput, homeworkInput, projectInput].forEach(slider => {
    slider.addEventListener('input', calculateGrade);
  });

  [checkQuestions, checkPresentations, checkPeer].forEach(checkbox => {
    checkbox.addEventListener('change', calculateGrade);
  });

  // Run initial calculation on load
  calculateGrade();


  // ==========================================
  // 5. Syllabus Roadmap Accordion Toggle
  // ==========================================
  const roadmapCards = document.querySelectorAll('.roadmap-card');

  roadmapCards.forEach(card => {
    card.addEventListener('click', (e) => {
      // Avoid triggering when clicking inner links if any
      if (e.target.tagName === 'A') return;

      const item = card.closest('.roadmap-item');
      const isActive = item.classList.contains('active');

      // (Optional) Close all other active items for single accordion feel
      // Uncomment if you prefer only one week open at a time:
      /*
      document.querySelectorAll('.roadmap-item').forEach(otherItem => {
        if (otherItem !== item) {
          otherItem.classList.remove('active');
        }
      });
      */

      item.classList.toggle('active');
    });
  });

  // Open first week by default to show interactive hints
  const firstWeekItem = document.querySelector('.roadmap-item');
  if (firstWeekItem) {
    firstWeekItem.classList.add('active');
  }


  // ==========================================
  // 6. Scroll Reveal (Intersection Observer)
  // ==========================================
  const revealElements = document.querySelectorAll('.reveal');

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        // Once revealed, no need to track it further
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach(el => {
    revealObserver.observe(el);
  });


  // ==========================================
  // 7. Interactive Aurora Parallax on Mouse Move
  // ==========================================
  const orbs = {
    orb1: document.querySelector('.orb-1'),
    orb2: document.querySelector('.orb-2'),
    orb3: document.querySelector('.orb-3'),
    orb4: document.querySelector('.orb-4'),
  };

  document.addEventListener('mousemove', (e) => {
    const mouseX = e.clientX / window.innerWidth - 0.5; // -0.5 to 0.5
    const mouseY = e.clientY / window.innerHeight - 0.5; // -0.5 to 0.5

    // Shift background orbs subtly based on mouse position to create perspective depth
    if (orbs.orb1) {
      orbs.orb1.style.transform = `translate(${mouseX * 60}px, ${mouseY * 60}px)`;
    }
    if (orbs.orb2) {
      orbs.orb2.style.transform = `translate(${mouseX * -80}px, ${mouseY * -80}px)`;
    }
    if (orbs.orb3) {
      orbs.orb3.style.transform = `translate(-50%, -50%) translate(${mouseX * 40}px, ${mouseY * 40}px)`;
    }
    if (orbs.orb4) {
      orbs.orb4.style.transform = `translate(${mouseX * -50}px, ${mouseY * 50}px)`;
    }
  });
});
