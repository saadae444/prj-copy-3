// ============================================
// LUXSHOP - Fichier JavaScript Centralisé
// ============================================

// ============================================
// MODULE PANIER
// ============================================

/**
 * Affiche le contenu du panier sur la page panier.html
 */
function afficherPanier() {
  const panier = JSON.parse(localStorage.getItem("panier")) || [];
  const container = document.getElementById("contenu-panier");
  const totalDiv = document.getElementById("total");
  const actions = document.getElementById("actions-panier");

  if (!container) return; // Si l'élément n'existe pas, on sort

  container.innerHTML = "";

  if (panier.length === 0) {
    container.innerHTML = "<p class='vide'>Votre panier est vide.</p>";
    if (totalDiv) totalDiv.textContent = "";
    if (actions) actions.style.display = "none";
    return;
  }

  if (actions) actions.style.display = "flex";

  let total = 0;

  panier.forEach((produit, index) => {
    total += produit.prix;

    const produitDiv = document.createElement("div");
    produitDiv.className = "produit";

    produitDiv.innerHTML = `
      <img src="${produit.image}" alt="${produit.nom}" />
      <div class="infos">
        <h4>${produit.nom}</h4>
        <p>Prix : ${produit.prix} DH</p>
      </div>
      <button class="supprimer" onclick="supprimer(${index})">Supprimer</button>
    `;

    container.appendChild(produitDiv);
  });

  if (totalDiv) totalDiv.textContent = `Total : ${total} DH`;
}

/**
 * Supprime un produit du panier par son index
 * @param {number} index - L'index du produit à supprimer
 */
function supprimer(index) {
  const panier = JSON.parse(localStorage.getItem("panier")) || [];
  panier.splice(index, 1);
  localStorage.setItem("panier", JSON.stringify(panier));
  afficherPanier();
}

/**
 * Ajoute un produit au panier et redirige vers la page panier
 * Cette fonction est appelée depuis les pages produits avec des données spécifiques
 */
function ajouterAuPanier() {
  // Récupérer les données du produit depuis les attributs data-* du bouton
  const button = event.target;
  const nom = button.getAttribute("data-nom");
  const prix = parseInt(button.getAttribute("data-prix"));
  const image = button.getAttribute("data-image");

  const produit = {
    nom: nom,
    prix: prix,
    image: image
  };

  const panier = JSON.parse(localStorage.getItem("panier")) || [];
  panier.push(produit);
  localStorage.setItem("panier", JSON.stringify(panier));
  
  window.location.href = "panier.html";
}

// ============================================
// MODULE AUTHENTIFICATION
// ============================================

/**
 * Bascule entre le formulaire de connexion et d'inscription
 */
function toggleForms() {
  const loginForm = document.getElementById('login-form');
  const signupForm = document.getElementById('signup-form');
  const loginMsg = document.getElementById('login-msg');
  const signupMsg = document.getElementById('signup-msg');

  if (loginForm && signupForm) {
    loginForm.classList.toggle('hidden');
    signupForm.classList.toggle('hidden');
    if (loginMsg) loginMsg.textContent = '';
    if (signupMsg) signupMsg.textContent = '';
  }
}

/**
 * Gère la soumission du formulaire d'inscription
 * @param {Event} e - L'événement de soumission du formulaire
 */
function handleSignup(e) {
  e.preventDefault();
  const signupMsg = document.getElementById('signup-msg');
  const name = document.getElementById('signup-name').value.trim();
  const email = document.getElementById('signup-email').value.trim();
  const password = document.getElementById('signup-password').value.trim();

  if (!email.includes('@')) {
    signupMsg.textContent = "Email invalide (il doit contenir '@').";
    signupMsg.classList.remove('success');
    return;
  }

  if (password.length < 8) {
    signupMsg.textContent = "Le mot de passe doit contenir au moins 8 caractères.";
    signupMsg.classList.remove('success');
    return;
  }

  localStorage.setItem('luxshop-user-email', email);
  localStorage.setItem('luxshop-user-password', password);

  signupMsg.textContent = "Compte créé avec succès ! Redirection...";
  signupMsg.classList.add('success');

  setTimeout(() => {
    window.location.href = "projet.html";
  }, 1200);
}

/**
 * Gère la soumission du formulaire de connexion
 * @param {Event} e - L'événement de soumission du formulaire
 */
function handleLogin(e) {
  e.preventDefault();
  const loginMsg = document.getElementById('login-msg');
  const email = document.getElementById('login-email').value.trim();
  const password = document.getElementById('login-password').value.trim();

  const storedEmail = localStorage.getItem('luxshop-user-email');
  const storedPassword = localStorage.getItem('luxshop-user-password');

  if (email === storedEmail && password === storedPassword) {
    window.location.href = "projet.html";
  } else {
    loginMsg.textContent = "Email ou mot de passe incorrect.";
    loginMsg.classList.remove('success');
  }
}

// ============================================
// MODULE PAIEMENT
// ============================================

/**
 * Traite le paiement et vide le panier
 * @param {Event} event - L'événement de soumission du formulaire
 */
function submitPayment(event) {
  event.preventDefault();
  alert("Paiement confirmé ! Merci pour votre achat.");
  localStorage.removeItem('panier');
  window.location.href = 'projet.html';
}

// ============================================
// INITIALISATION AUTOMATIQUE
// ============================================

/**
 * Initialise les fonctionnalités en fonction de la page courante
 */
document.addEventListener('DOMContentLoaded', function() {
  
  // Détection de la page courante
  const currentPage = window.location.pathname.split('/').pop();

  // Initialisation pour la page panier
  if (currentPage === 'panier.html') {
    afficherPanier();
  }

  // Initialisation pour la page login
  if (currentPage === 'login.html') {
    const loginForm = document.getElementById('login-form');
    const signupForm = document.getElementById('signup-form');

    if (loginForm) {
      loginForm.addEventListener('submit', handleLogin);
    }

    if (signupForm) {
      signupForm.addEventListener('submit', handleSignup);
    }
  }

  // Initialisation pour la page paiement
  if (currentPage === 'paiement.html') {
    const paymentForm = document.querySelector('form');
    if (paymentForm) {
      paymentForm.addEventListener('submit', submitPayment);
    }
  }
});
