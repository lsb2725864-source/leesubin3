// 광복회 시흥시지회 원페이지 인터랙션
const header = document.querySelector('.site-header');
const topButton = document.getElementById('topButton');
const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');

// 스크롤에 따른 헤더 및 TOP 버튼
function handleScroll() {
  const scrolled = window.scrollY > 40;
  header.classList.toggle('scrolled', scrolled);
  topButton.classList.toggle('show', window.scrollY > 420);
}
window.addEventListener('scroll', handleScroll, { passive: true });
handleScroll();

topButton.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// 모바일 메뉴 열기/닫기
menuToggle.addEventListener('click', () => {
  const isOpen = mainNav.classList.toggle('open');
  menuToggle.classList.toggle('active', isOpen);
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? '메뉴 닫기' : '메뉴 열기');
});
mainNav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    mainNav.classList.remove('open');
    menuToggle.classList.remove('active');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', '메뉴 열기');
  });
});

// 스크롤 등장 애니메이션
const revealTargets = document.querySelectorAll(
  '.section-heading, .about-grid, .program-card, .figure-card, .peace-copy, .activity, .course-facts, .monthly-panel, .lesson-card, .learning-goals, .instructor-inner, .contact-card'
);
revealTargets.forEach(el => el.classList.add('reveal'));
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealTargets.forEach(el => observer.observe(el));
} else {
  revealTargets.forEach(el => el.classList.add('visible'));
}

// 월별 교육 안내: 강의계획서에 없는 월별 일정·주제는 임의로 생성하지 않음
const monthSelect = document.getElementById('monthSelect');
const monthResult = document.getElementById('monthResult');
const monthNames = {
  3: '03', 4: '04', 5: '05', 6: '06', 7: '07',
  8: '08', 9: '09', 10: '10', 11: '11', 12: '12'
};

function renderMonth(month) {
  const number = monthNames[month] || '03';
  monthResult.innerHTML = `
    <div class="month-number">
      <span>2027</span><strong>${number}</strong><small>MONTH</small>
    </div>
    <div class="month-content">
      <span class="status-label">2027 학교 방문 교육</span>
      <h4>찾아가는 우리 고장 3·1독립운동사 교육 및 평화감수성</h4>
      <p>${month}월 교육 운영 기간입니다. 월별 확정 일정과 세부 운영 내용은 학교와 협의하여 안내합니다. 기본 교육과정에 따라 수업을 진행합니다.</p>
      <div class="lesson-tags">
        <span>1차시 · 우리 고장 독립운동사</span>
        <span>2차시 · 평화감수성과 글쓰기</span>
      </div>
    </div>`;
}
monthSelect.addEventListener('change', event => renderMonth(event.target.value));

// 2027년 운영 기간 내 기본값은 3월. 실제 확정 월별 일정은 담당자가 추후 업데이트.
monthSelect.value = '3';
renderMonth('3');
