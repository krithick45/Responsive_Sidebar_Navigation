document.addEventListener('DOMContentLoaded', () => {

    const closeBtn = document.getElementById('close-btnId');
    const sidebarId = document.getElementById('sidebarId');
    const menuBtnId = document.getElementById('menu-btnId');

    menuBtnId.addEventListener('click', () => {
        sidebarId.classList.add('active');
        menuBtnId.style.display = 'none';
    });

    closeBtn.addEventListener('click', () => {
        sidebarId.classList.remove('active');
        menuBtnId.style.display = 'block';
    });

    const submenuBtns = document.querySelectorAll('.sub-btn');

    submenuBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const container = document.getElementById(btn.dataset.container);
            const dropdown = btn.querySelector('.dropdown');

            // Toggle the active class and rotation
            container.classList.toggle('active');
            dropdown.classList.toggle('rotate');
        });
    });
});