// MEIOrçamentos — formulário de DEMONSTRAÇÃO (nenhum dado é enviado ou armazenado)

const form = document.getElementById("form-cadastro");
const status = document.getElementById("cadastro-status");

function mostrar(msg, tipo) {
    status.textContent = msg;
    status.className = "cadastro-status " + tipo;
}

form.addEventListener("submit", (evento) => {
    evento.preventDefault();

    const nome = form.nome.value.trim();
    const email = form.email.value.trim();
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    form.nome.removeAttribute("aria-invalid");
    form.email.removeAttribute("aria-invalid");

    if (nome.length < 2) {
        form.nome.setAttribute("aria-invalid", "true");
        form.nome.focus();
        mostrar("Informe seu nome.", "erro");
        return;
    }
    if (!emailOk) {
        form.email.setAttribute("aria-invalid", "true");
        form.email.focus();
        mostrar("Informe um e-mail válido.", "erro");
        return;
    }

    form.reset();
    mostrar("✅ Demonstração concluída. Nenhum dado foi enviado ou armazenado.", "ok");
});
