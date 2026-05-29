document.addEventListener('DOMContentLoaded', () => {
    const menuToggle = document.getElementById('menu-toggle');
    const megaMenu = document.getElementById('mega-menu');
    const menuBackdrop = document.getElementById('menu-backdrop');

    if (menuToggle && megaMenu) {
        menuToggle.addEventListener('click', () => {
            // Toggle the visibility of the mega menu
            const isOpen = !megaMenu.classList.contains('-translate-y-full');
            
            if (isOpen) {
                // Close menu
                megaMenu.classList.add('-translate-y-full', 'opacity-0', 'pointer-events-none');
                if (menuBackdrop) menuBackdrop.classList.add('opacity-0', 'pointer-events-none');
                
                // Update menu text/icon to closed state (optional if you want to swap icons)
                const textSpan = menuToggle.querySelector('span');
                if (textSpan) textSpan.textContent = 'Menu';
            } else {
                // Open menu
                megaMenu.classList.remove('-translate-y-full', 'opacity-0', 'pointer-events-none');
                if (menuBackdrop) menuBackdrop.classList.remove('opacity-0', 'pointer-events-none');
                
                // Update menu text/icon to open state
                const textSpan = menuToggle.querySelector('span');
                if (textSpan) textSpan.textContent = 'Close';
            }
        });
    }
});

// Initialize Lucide icons
document.addEventListener("DOMContentLoaded", () => {
    if (typeof lucide !== "undefined") {
        lucide.createIcons();
    }
});
