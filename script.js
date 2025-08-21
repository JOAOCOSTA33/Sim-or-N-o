const btnNao = document.getElementById("btnNao")
const btnSim = document.getElementById("btnSim")

btnNao.addEventListener("mouseover", () => {
    const container = btnNao.parentElement;

    // Pega o tamanho do container
    const containerWidth = container.offsetWidth
    const containerHeight = container.offsetHeight

    // Pega o tamanho do botão 
    const btnWidth = btnNao.offsetWidth
    const btnHeight = btnNao.offsetHeight

    const simRect = btnSim.getBoundingClientRect(); // Posição do botão sim
    const containerRect = container.getBoundingClientRect();

    let newLeft, newTop, naoRect;

    do{
    // Gera uma posição aleatória dentro do container
    newLeft = Math.random() * (containerWidth - btnWidth);
    newTop = Math.random() * (containerHeight - btnHeight);

    // Defie ret6angulo do botão Não
    naoRect = {
        left: newLeft,
        right: newLeft + btnWidth,
        top: newTop,
        bottom: newTop + btnHeight
    };

    // Enquanto colidir com o botão sim, gera outra posição
    } while (
        naoRect.left < (simRect.right - containerRect.left) &&
        naoRect.right > (simRect.left - containerRect.left) &&
        naoRect.top < (simRect.bottom - containerRect.top) &&
        naoRect.bottom > (simRect.top - containerRect.top)
    );



    // Aplica a posição
    btnNao.style.left = `${newLeft}px`;
    btnNao.style.top = `${newTop}px`;
})


btnSim.addEventListener("click", () => {
    // Cria um elemento <div> com mensagem
    const mensagem = document.createElement("div");
    mensagem.textContent = "Excelente minha princesa! ❤️";

    // Defie estilo no js
    mensagem.style.color = "white";
    mensagem.style.fontSize = "24px";
    mensagem.style.marginTop = "200px";
    mensagem.style.textAlign = "center"

    // Add a mensagem depois no botão
    btnSim.parentElement.appendChild(mensagem);
});