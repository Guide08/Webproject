(function () {
    document.addEventListener(
        'click',
        function (e) {
            const hamburgerBtn = e.target.closest('#hamburgerBtn');
            const mobileMenu = document.getElementById('mobileMenu');
            if (!mobileMenu) return;

            if (hamburgerBtn) {
                e.preventDefault();
                e.stopPropagation();
                mobileMenu.classList.toggle('active');
                return;
            }

            if (e.target.closest('#mobileMenu a')) {
                mobileMenu.classList.remove('active');
                return;
            }

            if (!e.target.closest('#mobileMenu')) {
                mobileMenu.classList.remove('active');
            }
        },
        true
    );
})();