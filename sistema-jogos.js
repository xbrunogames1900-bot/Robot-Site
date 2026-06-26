// Sistema Central do Jogo - Reconhecimento de Jogador e Dados
document.addEventListener("DOMContentLoaded", function() {
    
    // 1. VERIFICAÇÃO DE SEGURANÇA: O jogador está mesmo logado?
    const usuarioAtivo = sessionStorage.getItem("usuarioLogado");

    // Se o jogador não fez login e está a tentar aceder às páginas do jogo...
    if (!usuarioAtivo) {
        alert("Acesso negado! Por favor, faz login primeiro.");
        window.location.href = "login.html"; // Chuta-o de volta para o login
        return; // Para o código aqui
    }

    // 2. CARREGAR OS DADOS DO JOGADOR DA BASE DE DADOS (LocalStorage)
    const dadosContaRaw = localStorage.getItem("user_" + usuarioAtivo);
    let dadosJogador = JSON.parse(dadosContaRaw);

    // Se a conta existe mas nunca jogou antes, vamos dar-lhe os dados iniciais do jogo!
    if (!dadosJogador.moedas) {
        dadosJogador.moedas = 100; // Começa com 100 moedas de bónus!
        dadosJogador.nivel = 1;
        dadosJogador.itens = ["Robô Básico"]; // Inventário inicial
        
        // Guarda de volta no LocalStorage para salvar permanentemente
        localStorage.setItem("user_" + usuarioAtivo, JSON.stringify(dadosJogador));
    }

    // 3. ATUALIZAR A INTERFACE AUTOMATICAMENTE (Se os elementos existirem no HTML)
    
    // Procura no HTML um elemento para mostrar o nome (ex: <span id="nome-jogador"></span>)
    const elementoNome = document.getElementById("nome-jogador");
    if (elementoNome) {
        // Coloca o nome com a primeira letra maiúscula para ficar bonito
        elementoNome.textContent = usuarioAtivo.charAt(0).toUpperCase() + usuarioAtivo.slice(1);
    }

    // Procura no HTML um elemento para mostrar as moedas (ex: <span id="moedas-jogador"></span>)
    const elementoMoedas = document.getElementById("moedas-jogador");
    if (elementoMoedas) {
        elementoMoedas.textContent = dadosJogador.moedas;
    }

    // --- FUNÇÃO GLOBAL PARA ADICIONAR/GASTAR MOEDAS ---
    // Esta função fica disponível para quando fizermos a Loja ou o Jogo!
    window.atualizarMoedas = function(quantidade) {
        dadosJogador.moedas += quantidade;
        
        // Salva na "base de dados"
        localStorage.setItem("user_" + usuarioAtivo, JSON.stringify(dadosJogador));
        
        // Atualiza no ecrã imediatamente
        if (elementoMoedas) {
            elementoMoedas.textContent = dadosJogador.moedas;
        }
    };

    // --- FUNÇÃO PARA FAZER LOGOUT (SAIR) ---
    const btnSair = document.getElementById("btn-logout");
    if (btnSair) {
        btnSair.addEventListener("click", function() {
            sessionStorage.removeItem("usuarioLogado"); // Limpa a sessão
            window.location.href = "login.html"; // Volta para o login
        });
    }
});