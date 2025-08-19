document.addEventListener("DOMContentLoaded", () => {
    const tabButtons = document.querySelectorAll(".tab-button");
    const tabContents = document.querySelectorAll(".tab-content");
    const tabIndicator = document.querySelector(".tab-indicator");

    tabButtons.forEach((button, index) => {
        button.addEventListener("click", () => {
        // Remove active class from all buttons & contents
        tabButtons.forEach(btn => btn.classList.remove("active"));
        tabContents.forEach(content => content.classList.remove("active"));

        // Add active to clicked button & its tab
        button.classList.add("active");
        const tabId = button.getAttribute("data-tab");
        document.getElementById(tabId).classList.add("active");

        // Move tab indicator (optional)
        if (tabIndicator) {
            tabIndicator.style.left = button.offsetLeft + "px";
            tabIndicator.style.width = button.offsetWidth + "px";
        }
        });

        // set default active tab indicator
        if (index === 0 && tabIndicator) {
        tabIndicator.style.left = button.offsetLeft + "px";
        tabIndicator.style.width = button.offsetWidth + "px";
        }
    });
});

function showMensProducts() {
    document.getElementById("men_products").style.display = "";
    document.getElementById("why_section").style.display = "none";
    document.getElementById("slider_section").style.display = "none";
    document.getElementById("product_section").style.display = "none";
    document.getElementById("hero_area").style.display = "none";
}