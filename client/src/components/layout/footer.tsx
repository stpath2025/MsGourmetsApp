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
                <i className="fab fa-facebook"></i>
              </a>
              <a href="#" className="text-background/70 hover:text-primary transition-colors" data-testid="link-instagram">
                <i className="fab fa-instagram"></i>
              </a>
              <a href="#" className="text-background/70 hover:text-primary transition-colors" data-testid="link-tiktok">
                <i className="fab fa-tiktok"></i>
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
                <Link href="/shop">
                  <span className="hover:text-primary transition-colors" data-testid="link-footer-shop">Boutique</span>
                </Link>
              </li>
              <li>
                <Link href="/contact">
                  <span className="hover:text-primary transition-colors" data-testid="link-footer-contact">Contact</span>
                </Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Informations</h4>
            <ul className="space-y-2 text-background/70">
              <li><a href="#" className="hover:text-primary transition-colors" data-testid="link-terms">Conditions générales</a></li>
              <li><a href="#" className="hover:text-primary transition-colors" data-testid="link-privacy">Politique de confidentialité</a></li>
              <li><a href="#" className="hover:text-primary transition-colors" data-testid="link-legal">Mentions légales</a></li>
              <li><a href="#" className="hover:text-primary transition-colors" data-testid="link-allergens">Allergènes</a></li>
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
          <p data-testid="text-copyright">© 2024 MsGourmets. Tous droits réservés. | Valenciennes, France</p>
        </div>
      </div>
    </footer>
  );
}
