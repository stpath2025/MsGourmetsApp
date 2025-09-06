import { Link } from "wouter";

export default function Footer() {
  return (
    <footer className="bg-foreground text-background py-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          <div>
            <div className="text-2xl font-serif font-bold mb-4" data-testid="text-footer-logo">
              MS<span className="text-primary">Gourmets</span>
            </div>
            <p className="text-background/70 mb-4">
              Cookies artisanaux de qualité, préparés avec passion depuis notre atelier valenciennois.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-background/70 hover:text-primary transition-colors" data-testid="link-facebook">
                <i className="fab fa-facebook text-xl"></i>
              </a>
              <a href="#" className="text-background/70 hover:text-primary transition-colors" data-testid="link-instagram">
                <i className="fab fa-instagram text-xl"></i>
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Navigation</h4>
            <ul className="space-y-2 text-background/70">
              <li>
                <Link href="/">
                  <span className="hover:text-primary transition-colors" data-testid="link-footer-home">Accueil</span>
                </Link>
              </li>
              <li>
                <Link href="/products">
                  <span className="hover:text-primary transition-colors" data-testid="link-footer-products">Produits</span>
                </Link>
              </li>
              <li>
                <Link href="/shop">
                  <span className="hover:text-primary transition-colors" data-testid="link-footer-shop">Boutique</span>
                </Link>
              </li>
              <li>
                <Link href="/about">
                  <span className="hover:text-primary transition-colors" data-testid="link-footer-about">À propos</span>
                </Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Nous Contacter</h4>
            <ul className="space-y-2 text-background/70">
              <li className="flex items-center">
                <i className="fas fa-envelope mr-2 text-primary"></i>
                <a href="mailto:contact@msgourmets.fr" className="hover:text-primary transition-colors" data-testid="link-email">
                  contact@msgourmets.fr
                </a>
              </li>
              <li className="flex items-center">
                <i className="fas fa-phone mr-2 text-primary"></i>
                <a href="tel:+33123456789" className="hover:text-primary transition-colors" data-testid="link-phone">
                  +33 1 23 45 67 89
                </a>
              </li>
              <li className="flex items-center">
                <i className="fas fa-map-marker-alt mr-2 text-primary"></i>
                <span className="text-background/70">Valenciennes</span>
              </li>
              <li className="flex items-center">
                <i className="fab fa-instagram mr-2 text-primary"></i>
                <a href="#" className="hover:text-primary transition-colors" data-testid="link-instagram-footer">
                  Instagram
                </a>
              </li>
              <li className="flex items-center">
                <i className="fab fa-facebook mr-2 text-primary"></i>
                <a href="#" className="hover:text-primary transition-colors" data-testid="link-facebook-footer">
                  Facebook
                </a>
              </li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Paiement Sécurisé</h4>
            <div className="flex space-x-4 mb-4">
              <div className="bg-background/10 rounded p-2">
                <i className="fab fa-cc-visa text-2xl text-background/70"></i>
              </div>
              <div className="bg-background/10 rounded p-2">
                <i className="fab fa-cc-mastercard text-2xl text-background/70"></i>
              </div>
              <div className="bg-background/10 rounded p-2">
                <i className="fab fa-paypal text-2xl text-background/70"></i>
              </div>
            </div>
            <p className="text-background/70 text-sm">Transactions 100% sécurisées avec Stripe</p>
          </div>
        </div>
        
        <div className="border-t border-background/20 pt-8 text-center text-background/70">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-2 md:space-y-0">
            <p data-testid="text-copyright">Tous les droits sont réservés msgourmets.fr - 2025</p>
            <p className="text-sm">
              Powered by 
              <a href="https://straightpath.fr" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline ml-1">
                Straightpath.fr
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
