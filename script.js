document.addEventListener('DOMContentLoaded', () => {
  const sections = document.querySelectorAll('.page-section');
  const navLinks = document.querySelectorAll('.navbar-nav .nav-link');

  // Hàm cập nhật trạng thái Active trên Navbar
  function updateActiveNav() {
    let currentSectionId = '';

    // Tìm section đang nằm trên màn hình hiện tại
    sections.forEach((section) => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      
      // Nếu vị trí cuộn nằm trong phạm vi của section này
      if (window.scrollY >= sectionTop - sectionHeight / 3) {
        currentSectionId = section.getAttribute('id');
      }
    });

    // Bỏ class active ở tất cả các thẻ nav-link và chỉ thêm cho thẻ tương ứng
    navLinks.forEach((link) => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentSectionId}`) {
        link.classList.add('active');
      }
    });
  }

  // Lắng nghe sự kiện cuộn trang
  window.addEventListener('scroll', updateActiveNav);

  // Xử lý sự kiện click trực tiếp vào menu
  navLinks.forEach((link) => {
    link.addEventListener('click', function () {
      navLinks.forEach((nav) => nav.classList.remove('active'));
      this.classList.add('active');
    });
  });
  
});