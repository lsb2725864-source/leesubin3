광복회 시흥시지회 원페이지 홈페이지

[실행 방법]
1. ZIP 압축을 풉니다.
2. gwangbokhoe_siheung_onepage 폴더 안의 index.html을 크롬 등 웹브라우저로 엽니다.
3. 인터넷 연결이 있으면 Google Fonts가 적용됩니다.

[파일 구성]
- index.html : 홈페이지 구조와 콘텐츠
- style.css : 디자인 및 반응형 레이아웃
- script.js : 메뉴, 스크롤, TOP 버튼, 월별 선택 기능
- assets/logo.webp : 제공받은 광복회 로고

[강사 사진 교체]
index.html에서 instructor-section 영역의 photo-placeholder 블록을 실제 사진 img 요소로 교체하면 됩니다.
사진 파일은 assets/instructor.jpg로 저장하고 아래처럼 사용하세요.
<img src="assets/instructor.jpg" alt="강사 프로필 사진">

[월별 교육 안내]
현재 강의계획서에는 2027년 3~12월 운영 기간만 명시되어 있고 월별 확정 일정은 없습니다.
따라서 월 선택 시 해당 월의 기본 교육과정과 일정 협의 안내가 표시됩니다.
script.js의 renderMonth 함수를 수정해 실제 월별 일정을 추가할 수 있습니다.

[주의]
연락처와 기관 정보는 제공된 기관 프로필 및 강의계획서에 기재된 내용을 반영했습니다.
