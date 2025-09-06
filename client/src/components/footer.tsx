export default function Footer() {
  return (
    <footer className="bg-foreground text-background py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                <span className="font-script text-lg font-bold text-primary-foreground">MS</span>
              </div>
              <span className="font-semibold">MS Gourmets</span>
            </div>
            <p className="text-sm text-background/70">
              L'art du cookie artisanal français, livré avec passion depuis 2020.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Navigation</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#accueil" className="text-background/70 hover:text-background transition-colors" data-testid="footer-link-accueil">Accueil</a></li>
              <li><a href="#produits" className="text-background/70 hover:text-background transition-colors" data-testid="footer-link-produits">Produits</a></li>
              <li><a href="#apropos" className="text-background/70 hover:text-background transition-colors" data-testid="footer-link-apropos">À Propos</a></li>
              <li><a href="#contact" className="text-background/70 hover:text-background transition-colors" data-testid="footer-link-contact">Contact</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Service Client</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="text-background/70 hover:text-background transition-colors" data-testid="footer-link-livraison">Livraison</a></li>
              <li><a href="#" className="text-background/70 hover:text-background transition-colors" data-testid="footer-link-retours">Retours</a></li>
              <li><a href="#" className="text-background/70 hover:text-background transition-colors" data-testid="footer-link-faq">FAQ</a></li>
              <li><a href="#" className="text-background/70 hover:text-background transition-colors" data-testid="footer-link-support">Support</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Légal</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="text-background/70 hover:text-background transition-colors" data-testid="footer-link-cgv">CGV</a></li>
              <li><a href="#" className="text-background/70 hover:text-background transition-colors" data-testid="footer-link-confidentialite">Confidentialité</a></li>
              <li><a href="#" className="text-background/70 hover:text-background transition-colors" data-testid="footer-link-cookies">Cookies</a></li>
              <li><a href="#" className="text-background/70 hover:text-background transition-colors" data-testid="footer-link-mentions">Mentions légales</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-background/20 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-background/70 mb-4 md:mb-0" data-testid="copyright">
            Tous les droits sont réservés msgourmets.fr - 2025
          </p>
          <p className="text-sm text-background/70">
            Powered by <a href="https://straightpath.fr" className="text-primary hover:text-primary/80 transition-colors" data-testid="footer-link-powered">Straightpath.fr</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
