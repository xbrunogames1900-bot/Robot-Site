document.addEventListener("DOMContentLoaded", function() {
    
    // Elementos do HTML
    const authForm = document.getElementById("auth-form");
    const formTitle = document.getElementById("form-title");
    const formSubtitle = document.getElementById("form-subtitle");
    const emailGroup = document.getElementById("email-group");
    const emailInput = document.getElementById("email");
    const usernameInput = document.getElementById("username");
    const passwordInput = document.getElementById("password");
    const messageBox = document.getElementById("message-box");
    const btnAction = document.getElementById("btn-action");
    const toggleAuthLink = document.getElementById("toggle-auth");
    const footerText = document.getElementById("footer-text");

    // "login" indica modo de entrada, "register" indica criação de conta
    let currentMode = "login";

    // Deixa uma conta mestre pré-criada automática (admin / robot123)
    if (!localStorage.getItem("user_admin")) {
        localStorage.setItem("user_admin", JSON.stringify({
            username: "admin",
            password: "robot123",
            email: "admin@robot.com"
        }));
    }

    // Função para emitir alertas dentro do ecrã
    function showMessage(text, type) {
        messageBox.textContent = text;
        messageBox.className = "message-box " + (type === "error" ? "error-mode" : "success-mode");
        messageBox.style.visibility = "visible";
    }

    // Altera a interface entre Criar Conta e Login
    toggleAuthLink.addEventListener("click", function() {
        usernameInput.value = "";
        passwordInput.value = "";
        emailInput.value = "";
        messageBox.style.visibility = "hidden";

        if (currentMode === "login") {
            currentMode = "register";
            formTitle.textContent = "Criar Conta";
            formSubtitle.textContent = "Registe-se para começar a jogar";
            emailGroup.classList.remove("hidden");
            emailInput.required = true;
            btnAction.textContent = "Finalizar Registo";
            footerText.innerHTML = 'Já tem uma conta? <a id="toggle-auth">Fazer Login</a>';
        } else {
            currentMode = "login";
            formTitle.textContent = "Projeto Robot";
            formSubtitle.textContent = "Insira as suas credenciais para aceder ao painel";
            emailGroup.classList.add("hidden");
            emailInput.required = false;
            btnAction.textContent = "Entrar no Sistema";
            footerText.innerHTML = 'Não tem conta? <a id="toggle-auth">Criar uma nova conta</a>';
        }

        // Re-vincula o clique ao novo link gerado dinamicamente
        document.getElementById("toggle-auth").addEventListener("click", arguments.callee);
    });

    // Submissão do Formulário
    authForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const username = usernameInput.value.trim().toLowerCase();
        const password = passwordInput.value;
        const email = emailInput.value.trim();

        // ---------------- LOGICA DE CRIAR CONTA ----------------
        if (currentMode === "register") {
            // Verifica se o nome já existe na memória
            if (localStorage.getItem("user_" + username)) {
                showMessage("Este nome de utilizador já existe!", "error");
                return;
            }

            // Cria o objeto com os dados coletados
            const novoUtilizador = {
                username: username,
                email: email,
                password: password
            };

            // GUARDA AS INFORMAÇÕES PERMANENTEMENTE NO LOCALSTORAGE
            localStorage.setItem("user_" + username, JSON.stringify(novoUtilizador));

            showMessage("Conta criada! A mudar para ecrã de Login...", "success");

            // Aguarda 1.5s e simula o clique para voltar ao Login sozinho
            setTimeout(function() {
                toggleAuthLink.click();
            }, 1500);
        } 
        
        // ---------------- LOGICA DE FAZER LOGIN ----------------
        else if (currentMode === "login") {
            // Procura o utilizador correspondente na memória local
            const contaGuardada = localStorage.getItem("user_" + username);

            if (contaGuardada) {
                const dadosConta = JSON.parse(contaGuardada);

                // Valida a palavra-passe guardada
                if (dadosConta.password === password) {
                    showMessage("Acesso autorizado! A entrar...", "success");
                    
                    // Guarda o utilizador logado na sessão ativa
                    sessionStorage.setItem("usuarioLogado", username);

                    setTimeout(function() {
                        window.location.href = "index.html"; // Redireciona para o teu jogo principal
                    }, 1000);
                } else {
                    showMessage("Palavra-passe incorreta.", "error");
                    passwordInput.value = "";
                    passwordInput.focus();
                }
            } else {
                showMessage("Este utilizador não existe.", "error");
            }
        }
    });
});