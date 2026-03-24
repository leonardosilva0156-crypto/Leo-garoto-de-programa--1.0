window.addEventListener("scroll", function(){
    let menu = document.querySelector("#header")
    menu.classList.toggle('sticky', window.scrollY > 0)
})

const criarBtn = document.getElementById("criar");
const fecharBtn = document.getElementById("fechar");
const janela = document.getElementById("janela");


criarBtn.addEventListener("click", () => {
    janela.classList.add("open");
});

fecharBtn.addEventListener("click", () => {
    janela.classList.remove("open");

});