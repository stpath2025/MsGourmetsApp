# Thème WordPress MS Gourmets

Un thème WordPress personnalisé pour MS Gourmets, boutique artisanale de cookies à Valenciennes. Ce thème préserve le design élégant de l'application React originale tout en intégrant parfaitement WordPress et WooCommerce.

## 🍪 Fonctionnalités

### Design & Interface
- **Design French Bakery** : Palette de couleurs chaleureuses avec des tons orange et beiges
- **Typographies Google Fonts** : Playfair Display (serif) et Inter (sans-serif)
- **Responsive Design** : Compatible mobile, tablette et desktop
- **Animations CSS** : Transitions fluides et effets hover élégants
- **Texture Cookie** : Arrière-plans texturés rappelant l'artisanat

### Intégration WooCommerce
- **Templates personnalisés** : Shop, produits, panier entièrement stylés
- **Cartes produits** : Design cohérent avec badges promo et stock
- **Galerie produits** : Zoom, aperçu rapide et navigation intuitive
- **Panier & Checkout** : Interface française complète
- **Comptes clients** : Pages Mon compte intégrées

### Fonctionnalités Techniques
- **JavaScript avancé** : AJAX, animations, mobile menu
- **SEO optimisé** : Balisage sémantique et meta descriptions
- **Performance** : CSS et JS optimisés, lazy loading
- **Sécurité** : Headers sécurisés, validation des données
- **Accessibilité** : Navigation clavier, lecteurs d'écran

### Pages & Templates
- **Page d'accueil** : Hero section, produit vedette, catégories
- **Boutique** : Grille produits avec filtres et tri
- **Produit unique** : Galerie, description, avis, produits liés
- **Recherche** : Résultats avec suggestions et produits populaires
- **404 personnalisée** : Page d'erreur avec navigation utile

## 📦 Installation

### Prérequis
- WordPress 6.0 ou plus récent
- PHP 8.0 ou plus récent
- WooCommerce 7.0 ou plus récent
- Serveur avec mod_rewrite activé

### Installation du thème

1. **Télécharger le thème**
   ```bash
   # Copier le dossier ms-gourmets dans wp-content/themes/
   cp -r ms-gourmets /path/to/wordpress/wp-content/themes/
   ```

2. **Activer le thème**
   - Aller dans `Apparence > Thèmes` dans l'admin WordPress
   - Cliquer sur "Activer" sur le thème MS Gourmets

3. **Installer WooCommerce**
   - Aller dans `Extensions > Ajouter`
   - Rechercher et installer "WooCommerce"
   - Suivre l'assistant de configuration WooCommerce

### Configuration initiale

1. **Logo et identité**
   - Aller dans `Apparence > Personnaliser > Identité du site`
   - Télécharger le logo MS Gourmets
   - Définir le titre et la description

2. **Menus**
   - Aller dans `Apparence > Menus`
   - Créer un menu principal avec :
     - Accueil
     - Boutique
     - Contact
   - Assigner au menu "Primary Menu"

3. **Pages WooCommerce**
   - WooCommerce créera automatiquement :
     - Boutique
     - Panier
     - Commande
     - Mon compte
   - Vérifier dans `WooCommerce > Réglages > Avancé`

4. **Widgets pied de page**
   - Aller dans `Apparence > Widgets`
   - Configurer les 3 zones de pied de page :
     - Footer Column 1 : Informations entreprise
     - Footer Column 2 : Liens rapides
     - Footer Column 3 : Coordonnées

## 🎨 Personnalisation

### Customizer WordPress

Le thème inclut plusieurs options dans `Apparence > Personnaliser` :

**Section Hero**
- `hero_title` : Titre principal de la page d'accueil
- `hero_subtitle` : Sous-titre descriptif

**Informations de contact**
- `phone_number` : Numéro de téléphone
- `email_address` : Adresse e-mail
- `address` : Adresse physique

### Couleurs personnalisées

Modifier les variables CSS dans `style.css` :

```css
:root {
  --primary: hsl(30, 85%, 55%);     /* Orange principal */
  --background: hsl(36, 50%, 96%);   /* Beige clair */
  --foreground: hsl(30, 20%, 15%);   /* Brun foncé */
  --card: hsl(36, 40%, 98%);         /* Blanc cassé */
  --muted: hsl(35, 20%, 90%);        /* Beige moyen */
}
```

### Polices personnalisées

Remplacer les imports Google Fonts dans `style.css` :

```css
@import url('https://fonts.googleapis.com/css2?family=VotrePolice:wght@400;700&display=swap');

:root {
  --font-serif: 'VotrePolice', serif;
  --font-sans: 'VotrePolice', sans-serif;
}
```

## 🛍️ Configuration WooCommerce

### Produits et catégories

1. **Créer les catégories**
   - Cookie du Moment
   - Cookies Fourrés
   - Cookies Gourmets
   - Cookies Pizzas

2. **Attributs produits**
   - Créer un attribut "Allergènes"
   - L'utiliser pour afficher les informations d'allergie

3. **Produit vedette**
   - Créer un article de type "Featured Product"
   - Ou utiliser la fonction produit vedette de WooCommerce

### Paiements et livraison

1. **Méthodes de paiement**
   - PayPal
   - Stripe
   - Virement bancaire
   - Chèque

2. **Zones et méthodes de livraison**
   - Livraison à Valenciennes
   - Retrait en magasin
   - Expédition France

### Taxes et facturation

1. **Configuration des taxes**
   - Taux TVA France : 20%
   - Classes de taxes selon les produits

2. **Facturation**
   - Activer les factures automatiques
   - Personnaliser les e-mails WooCommerce

## 🔧 Développement

### Structure des fichiers

```
ms-gourmets/
├── style.css              # Styles principaux + header thème
├── functions.php           # Fonctions PHP et hooks
├── index.php              # Template principal
├── front-page.php         # Page d'accueil
├── header.php             # En-tête
├── footer.php             # Pied de page
├── search.php             # Page de recherche
├── 404.php               # Page d'erreur 404
├── assets/
│   ├── css/              # Styles additionnels
│   ├── js/               # JavaScript
│   └── images/           # Images du thème
├── woocommerce/
│   ├── archive-product.php    # Page boutique
│   ├── single-product.php     # Page produit
│   └── content-product.php    # Carte produit
└── templates/            # Templates personnalisés
```

### Hooks et filtres

Le thème utilise plusieurs hooks WordPress :

```php
// Hooks principaux
add_action('after_setup_theme', 'ms_gourmets_setup');
add_action('wp_enqueue_scripts', 'ms_gourmets_scripts');
add_action('widgets_init', 'ms_gourmets_widgets_init');

// Hooks WooCommerce
add_action('woocommerce_shop_loop_item_title', 'ms_gourmets_product_title');
add_action('wp_ajax_add_to_cart', 'ms_gourmets_add_to_cart');
```

### Fonctions utilitaires

```php
// Récupérer le produit vedette
ms_gourmets_get_featured_product()

// Récupérer les catégories de produits
ms_gourmets_get_product_categories()

// Formater le prix
ms_gourmets_format_price($price)
```

## 📱 Responsive & Mobile

Le thème est entièrement responsive avec :

- **Mobile First** : Design optimisé mobile en priorité
- **Breakpoints** : 768px (tablette), 480px (petit mobile)
- **Menu mobile** : Navigation hamburger avec animations
- **Touch friendly** : Boutons et liens adaptés au tactile
- **Images optimisées** : Tailles d'images responsives

## ⚡ Performance

### Optimisations incluses

- **CSS minifié** : Styles optimisés pour la production
- **JavaScript optimisé** : Code modulaire et efficace
- **Images optimisées** : WebP supporté, lazy loading
- **Cache-friendly** : Headers de cache appropriés
- **Scripts différés** : Chargement non-bloquant

### Recommandations

1. **Plugin de cache** : WP Rocket, W3 Total Cache
2. **CDN** : CloudFlare, KeyCDN
3. **Optimisation images** : Smush, ShortPixel
4. **Minification** : Autoptimize

## 🔒 Sécurité

Le thème inclut plusieurs mesures de sécurité :

- **Validation des données** : Toutes les entrées sont validées
- **Échappement des sorties** : Protection XSS
- **Nonces CSRF** : Protection contre les attaques CSRF
- **Headers sécurisés** : X-Frame-Options, X-Content-Type-Options
- **Sanitisation** : Nettoyage des données utilisateur

## 🌐 Traduction

Le thème est prêt pour la traduction avec :

- **Text Domain** : `ms-gourmets`
- **Fichiers POT** : Générés automatiquement
- **Strings** : Tous les textes sont traduisibles
- **Pluriels** : Support des formes plurielles

Pour traduire :

1. Utiliser un plugin comme Loco Translate
2. Ou créer manuellement les fichiers `.po`/.`mo`
3. Placer dans `/languages/`

## 📞 Support

### Documentation WooCommerce

- [Documentation officielle](https://woocommerce.com/documentation/)
- [Hooks et filtres](https://woocommerce.github.io/code-reference/hooks/hooks.html)

### Ressources WordPress

- [Codex WordPress](https://codex.wordpress.org/)
- [Developer Handbook](https://developer.wordpress.org/)

### Debugging

Activer le debug WordPress dans `wp-config.php` :

```php
define('WP_DEBUG', true);
define('WP_DEBUG_LOG', true);
define('WP_DEBUG_DISPLAY', false);
```

## 📝 Changelog

### Version 1.0.0
- Version initiale du thème
- Intégration complète WooCommerce
- Design French Bakery responsive
- Fonctionnalités JavaScript avancées
- Pages personnalisées (404, recherche)
- Optimisations performance et SEO

---

**MS Gourmets Theme** - Développé avec ❤️ pour préserver l'élégance du design original dans WordPress.

*Cookies artisanaux de Valenciennes - Fait avec amour en France*