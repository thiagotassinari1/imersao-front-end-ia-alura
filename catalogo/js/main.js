import { categories } from './data.js';
import { createCarousel } from './components/Carousel.js';

document.addEventListener('DOMContentLoaded', () => {
    const activeProfile = JSON.parse(localStorage.getItem('activeProfile') || 'null');
    const nomePerfil = activeProfile?.name || localStorage.getItem('perfilAtivoNome');
    const imagemPerfil = activeProfile?.image || localStorage.getItem('perfilAtivoImagem');

    if (nomePerfil || imagemPerfil) {
        const kidsLink = document.querySelector('.kids-link');
        const profileIcon = document.querySelector('.profile-icon');
        
        if (kidsLink && nomePerfil) kidsLink.textContent = nomePerfil;
        if (profileIcon && imagemPerfil) {
            // Se a imagem foi salva com caminho absoluto, usa diretamente;
            // se ainda for relativo, tenta transformar para raiz.
            let imageSrc = imagemPerfil;
            if (!imageSrc.startsWith('http') && !imageSrc.startsWith('/')) {
                imageSrc = '/' + imageSrc.replace(/^\/+/, '');
            }
            profileIcon.src = imageSrc;
        }
    }

    const container = document.getElementById('main-content');
    
    if (container) {
        categories.forEach(category => {
            const carousel = createCarousel(category);
            container.appendChild(carousel);
        });
    }
});
