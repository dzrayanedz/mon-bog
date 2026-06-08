// ==========================================
// 1. CODE POUR LA BARRE DE RECHERCHE
// ==========================================
const barre = document.getElementById('barreRecherche');
const cartes = document.querySelectorAll('section, form');
const bouton = document.getElementById('btn-effacer')

// On vérifie si la barre de recherche existe sur la page actuelle
if (barre) {
    barre.addEventListener('input', function() {
        const recherche = barre.value.toLowerCase();

if (bouton) {
    bouton.addEventListener('click', function() {
        
        // Action 1 : Vider le texte de la barre de recherche
        barre.value = ""; 
        
        // Action 2 : Parcourir toutes les cartes pour les réafficher
        cartes.forEach(function(carte) {
            carte.style.display = "block"; // Remet chaque carte en visible
        });

    });
}

        cartes.forEach(function(carte) {
            const titre = carte.querySelector('h2, h3, h1');
            if (titre) {
                const texteTitre = titre.textContent.toLowerCase();
                
                if (texteTitre.includes(recherche)) {
                    carte.style.display = "block";
                } else {
                    carte.style.display = "none";
                }
            }
        });
    });
}

// ==========================================
// 2. CODE POUR LE FORMULAIRE DE PROFIL
// ==========================================
const formulaireProfil = document.querySelector('form');
const zoneDescription = document.querySelector('textarea');

// On vérifie si le formulaire existe sur la page actuelle
if (formulaireProfil && zoneDescription) {
    formulaireProfil.addEventListener('submit', function(evenement) {
        if (zoneDescription.value.trim() === "") {
            evenement.preventDefault(); // Bloque le changement de page
            alert("Oups ! Tu as oublié de remplir ta description !");
        } else {
            alert("Merci ! Redirection en cours...");
        }
    });
}