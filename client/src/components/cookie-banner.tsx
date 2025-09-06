import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";

export default function CookieBanner() {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const hasAccepted = localStorage.getItem('cookiesAccepted');
    if (hasAccepted) {
      setIsVisible(false);
    }

    // Auto-fade after 10 seconds if not dismissed
    const timer = setTimeout(() => {
      if (isVisible) {
        const banner = document.getElementById('cookieBanner');
        if (banner) {
          banner.style.opacity = '0.8';
        }
      }
    }, 10000);

    return () => clearTimeout(timer);
  }, [isVisible]);

  const handleAccept = () => {
    localStorage.setItem('cookiesAccepted', 'true');
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div 
      id="cookieBanner" 
      className="fixed bottom-0 left-0 right-0 z-40 cookie-banner p-4 text-primary-foreground shadow-lg"
      data-testid="cookie-banner"
    >
      <div className="container mx-auto flex flex-col sm:flex-row items-center justify-between space-y-3 sm:space-y-0">
        <div className="flex items-center space-x-3">
          <span className="text-2xl">🍪</span>
          <p className="text-sm font-medium">
            Les cookies sont livrés jusqu'à vous en moins de 48h - Livraison gratuite dès 30€
          </p>
        </div>
        <Button
          onClick={handleAccept}
          variant="secondary"
          className="bg-primary-foreground text-primary hover:bg-opacity-90"
          data-testid="button-accept-cookies"
        >
          J'accepte
        </Button>
      </div>
    </div>
  );
}
