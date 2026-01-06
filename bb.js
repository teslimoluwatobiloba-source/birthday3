const images = document.querySelectorAll(".reveal-img");

images.forEach(img => {
    img.addEventListener("click", () => {
        const realImage = img.getAttribute("data-real");
        img.src = realImage;
        img.style.cursor = "default";
    });
});
