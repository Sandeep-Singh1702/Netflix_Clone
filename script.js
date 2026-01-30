const faqs = document.querySelectorAll(".faqbox");

faqs.forEach(faq => {
    faq.addEventListener("click", () => {

        faq.classList.toggle("active");

        const plus = faq.querySelector(".plus-icon");
        const minus = faq.querySelector(".minus-icon");

        if (faq.classList.contains("active")) {
            plus.style.display = "none";
            minus.style.display = "block";
        } else {
            plus.style.display = "block";
            minus.style.display = "none";
        }

    });
});