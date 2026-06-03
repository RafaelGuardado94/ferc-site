
// SCROLL ANIMATION
const reveals = document.querySelectorAll(".reveal");

window.addEventListener("scroll", () => {
    reveals.forEach(el => {
        const top = el.getBoundingClientRect().top;

        if(top < window.innerHeight - 100){
            el.classList.add("active");
        }
    });
});


// GALERIA FILTRO
const buttons = document.querySelectorAll(".filters button");
const items = document.querySelectorAll(".item");

buttons.forEach(btn => {
    btn.addEventListener("click", () => {

        const filter = btn.dataset.filter;

        items.forEach(item => {

            if(filter === "all" || item.classList.contains(filter)){
                item.style.display = "block";
            } else {
                item.style.display = "none";
            }

        });

    });
});


// FORM
document.querySelector(".form").addEventListener("submit", e => {
    e.preventDefault();
    alert("Mensagem enviada!");
});