document.addEventListener("DOMContentLoaded", function() {
    // تشغيل قائمة الجوال الـ Hamburger Menu
    const menuToggle = document.getElementById("menuToggle");
    const navMenu = document.getElementById("navMenu");

    if (menuToggle && navMenu) {
        menuToggle.addEventListener("click", function() {
            navMenu.classList.toggle("show-menu");
        });
    }

    // تشغيل القائمة المنسدلة عند الضغط على الشاشات التي تدعم اللمس والجوال
    const dropdown = document.querySelector(".nav-item.dropdown");
    if (dropdown) {
        dropdown.addEventListener("click", function(e) {
            if(window.innerWidth <= 768) {
                const subMenu = this.querySelector(".dropdown-menu");
                if(subMenu.style.display === "block") {
                    subMenu.style.display = "none";
                } else {
                    subMenu.style.display = "block";
                }
            }
        });
    }
});

const names = [
    "💗 أحمد محمد 💗",
    "💗 يوسف علي 💗",
    "💗 محمد خالد 💗",
];

const grid = document.querySelector(".subscribers-grid");

names.forEach(name => {
    grid.innerHTML += `
        <div class="subscriber-card">
            <h3>${name}</h3>
        </div>
    `;
});