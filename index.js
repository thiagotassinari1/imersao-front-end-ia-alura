/**
 * ===== FUNCIONALIDADE DE DARK/LIGHT MODE =====
 * Esta seção gerencia o sistema de alternância entre modo escuro e modo claro.
 * O tema é persistente no localStorage, assim o usuário mantém sua preferência ao recarregar a página.
 */

// Referência ao botão de toggle do tema
const themeToggle = document.getElementById('themeToggle');

// Recupera o tema salvo do localStorage ou define 'dark-mode' como padrão
// localStorage é usado para persistir a preferência do usuário entre sessões
const preferredTheme = localStorage.getItem('theme') || 'dark-mode';

/**
 * Função toggleTheme()
 * Alterna entre os modos dark e light
 * 
 * Processo:
 * 1. Verifica se o corpo (body) possui a classe 'light-mode'
 * 2. Se possui light-mode (está em modo claro):
 *    - Remove a classe 'light-mode' para voltar ao dark mode
 *    - Atualiza o ícone para 🌙 (lua - indicando que pode ativar dark mode)
 *    - Salva 'dark-mode' no localStorage
 * 3. Se não possui light-mode (está em dark mode):
 *    - Adiciona a classe 'light-mode' para ativar o modo claro
 *    - Atualiza o ícone para ☀️ (sol - indicando que pode ativar light mode)
 *    - Salva 'light-mode' no localStorage
 */
function toggleTheme() {
    if (document.body.classList.contains('light-mode')) {
        // Remover light-mode = voltando para dark-mode
        document.body.classList.remove('light-mode');
        // Atualiza o ícone do botão para lua (dark mode)
        themeToggle.querySelector('.icon').textContent = '🌙';
        // Persiste a preferência no localStorage
        localStorage.setItem('theme', 'dark-mode');
    } else {
        // Adicionar light-mode = ativando light-mode
        document.body.classList.add('light-mode');
        // Atualiza o ícone do botão para sol (light mode)
        themeToggle.querySelector('.icon').textContent = '☀️';
        // Persiste a preferência no localStorage
        localStorage.setItem('theme', 'light-mode');
    }
}

/**
 * Carregar tema salvo ao abrir a página
 * 
 * Quando o usuário acessa o site, esta seção verifica qual tema ele
 * usava anteriormente e aplica automaticamente:
 * - Se preferredTheme for 'light-mode':
 *   1. Adiciona a classe 'light-mode' ao body
 *   2. Atualiza o ícone para ☀️
 * - Se preferredTheme for 'dark-mode' (padrão):
 *   As classes já estão corretas (sem mudanças necessárias)
 */
if (preferredTheme === 'light-mode') {
    document.body.classList.add('light-mode');
    themeToggle.querySelector('.icon').textContent = '☀️';
}

/**
 * Event Listener - Clique no botão de toggle
 * Quando o usuário clica no botão .theme-toggle,
 * a função toggleTheme() é acionada para alternar entre os modos
 */
themeToggle.addEventListener('click', toggleTheme);

/**
 * ===== FUNCIONALIDADE DE ARMAZENAMENTO DE PERFIL ATIVO =====
 * Esta seção gerencia o armazenamento do perfil selecionado no localStorage
 * para que possa ser exibido na página de catálogo
 */

// Seleciona todos os links de perfil
const profileLinks = document.querySelectorAll('.profile');

/**
 * Adiciona event listener a cada perfil
 * Quando o usuário clica em um perfil:
 * 1. Obtém o nome e a imagem do perfil dos atributos data
 * 2. Armazena essas informações no localStorage
 * 3. Navega para a página de catálogo
 */
profileLinks.forEach(profile => {
    profile.addEventListener('click', (event) => {
        // Obtém o nome do perfil do atributo data-profile-name
        const profileName = profile.getAttribute('data-profile-name');
        
        // Obtém a imagem do perfil do atributo data-profile-image
        const profileImage = profile.getAttribute('data-profile-image');
        
        // Corrige caminho relativo para ser absoluto a partir da raiz (para funcionar do catálogo)
        let profileImagePath = profileImage;
        if (profileImage && !profileImage.startsWith('http') && !profileImage.startsWith('/')) {
            profileImagePath = '/' + profileImage.replace(/^\/+/, '');
        }

        // Armazena as informações do perfil no localStorage em duas formas:
        // 1) Objeto JSON em activeProfile
        // 2) chaves individuais em perfilAtivoNome e perfilAtivoImagem (usado por catalogo/js/main.js)
        localStorage.setItem('activeProfile', JSON.stringify({
            name: profileName,
            image: profileImagePath
        }));
        localStorage.setItem('perfilAtivoNome', profileName);
        localStorage.setItem('perfilAtivoImagem', profileImagePath);
        
        // Opcional: exibe no console para confirmar o armazenamento
        console.log('Perfil selecionado:', { name: profileName, image: profileImage });
    });
});