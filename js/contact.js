document.addEventListener("DOMContentLoaded", () => {

    const form = document.getElementById("contactForm");
    const modal = document.getElementById("successModal");

    form.addEventListener("submit", function(e){

        e.preventDefault();

        modal.classList.add("show");

        confetti({
            particleCount:300,
            spread:180,
            origin:{y:0.6}
        });

        setTimeout(() => {
            modal.classList.remove("show");
        },3000);

        form.reset();
    });

});
const themeBtn = document.getElementById("themeToggle");

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark-mode");

    if(document.body.classList.contains("dark-mode")){
        themeBtn.innerHTML = "☀️";
        localStorage.setItem("theme","dark");
    }
    else{
        themeBtn.innerHTML = "🌙";
        localStorage.setItem("theme","light");
    }

});

if(localStorage.getItem("theme")==="dark"){

    document.body.classList.add("dark-mode");

    themeBtn.innerHTML = "☀️";
}