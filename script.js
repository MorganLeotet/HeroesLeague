// Ouvrir les popups
document.querySelectorAll('.btnName').forEach(button => {
    button.addEventListener('click', () => {
        const popupId = 'popup' + button.id.slice(3); // btnPoulpy -> popupPoulpy
        const popup = document.getElementById(popupId);
        if (popup) popup.style.display = 'flex';
    });
});

// Fermer les popups avec la croix
document.querySelectorAll('.close').forEach(close => {
    close.addEventListener('click', () => {
        const popup = close.closest('.popup');
        if (popup) popup.style.display = 'none';
    });
});

// Fermer le popup si on clique en dehors du contenu
window.addEventListener('click', e => {
    if (e.target.classList.contains('popup')) {
        e.target.style.display = 'none';
    }
});

