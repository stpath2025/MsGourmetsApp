import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface Review {
  id: number;
  content: string;
  author: string;
  authorType: string;
  rating: number;
}

const reviews: Review[] = [
  {
    id: 1,
    content: "Des cookies absolument délicieux ! La texture est parfaite et les saveurs sont incroyables. Je recommande vivement !",
    author: "Marie L.",
    authorType: "Cliente vérifiée",
    rating: 5
  },
  {
    id: 2,
    content: "Mes enfants adorent ! Chaque commande est une fête. Merci pour ces moments de bonheur gourmand.",
    author: "Pierre D.",
    authorType: "Client fidèle",
    rating: 5
  },
  {
    id: 3,
    content: "Une découverte extraordinaire ! La qualité artisanale se ressent dans chaque bouchée. Bravo !",
    author: "Sarah M.",
    authorType: "Nouvelle cliente",
    rating: 5
  },
  {
    id: 4,
    content: "Le meilleur cookie que j'aie jamais mangé ! Service client exceptionnel et livraison rapide.",
    author: "Thomas R.",
    authorType: "Client régulier",
    rating: 5
  },
  {
    id: 5,
    content: "MS Gourmets a transformé mes goûters en vrais moments de plaisir. Incroyable savoir-faire !",
    author: "Camille B.",
    authorType: "Fan inconditionnelle",
    rating: 5
  }
];

export default function ReviewsCarousel() {
  const [currentReview, setCurrentReview] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentReview((prev) => (prev + 1) % reviews.length);
    }, 4000);

    return () => clearInterval(timer);
  }, []);

  const nextReview = () => {
    setCurrentReview((prev) => (prev + 1) % reviews.length);
  };

  const prevReview = () => {
    setCurrentReview((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  return (
    <div className="relative max-w-4xl mx-auto">
      {/* Main Review Display */}
      <div className="relative h-64 overflow-hidden rounded-2xl">
        {reviews.map((review, index) => (
          <div
            key={review.id}
            className={`absolute inset-0 transition-transform duration-500 ease-in-out ${
              index === currentReview
                ? 'transform translate-x-0'
                : index < currentReview
                ? 'transform -translate-x-full'
                : 'transform translate-x-full'
            }`}
          >
            <Card className="h-full">
              <CardContent className="p-8 flex flex-col justify-center h-full text-center">
                <div className="flex justify-center mb-6">
                  <div className="flex text-yellow-400">
                    {[...Array(review.rating)].map((_, i) => (
                      <i key={i} className="fas fa-star text-xl"></i>
                    ))}
                  </div>
                </div>
                <p className="text-muted-foreground text-lg mb-6 italic leading-relaxed">
                  "{review.content}"
                </p>
                <div className="flex items-center justify-center">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mr-4">
                    <i className="fas fa-user text-primary text-lg"></i>
                  </div>
                  <div>
                    <p className="font-serif font-semibold text-lg">{review.author}</p>
                    <p className="text-sm text-muted-foreground">{review.authorType}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        ))}
      </div>

      {/* Navigation Buttons */}
      <Button
        variant="outline"
        size="sm"
        onClick={prevReview}
        className="absolute left-4 top-1/2 transform -translate-y-1/2 rounded-full w-10 h-10 p-0"
        data-testid="button-prev-review"
      >
        <i className="fas fa-chevron-left"></i>
      </Button>
      
      <Button
        variant="outline"
        size="sm"
        onClick={nextReview}
        className="absolute right-4 top-1/2 transform -translate-y-1/2 rounded-full w-10 h-10 p-0"
        data-testid="button-next-review"
      >
        <i className="fas fa-chevron-right"></i>
      </Button>

      {/* Indicators */}
      <div className="flex justify-center mt-6 space-x-2">
        {reviews.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentReview(index)}
            className={`w-3 h-3 rounded-full transition-colors ${
              index === currentReview ? 'bg-primary' : 'bg-gray-300'
            }`}
            data-testid={`indicator-${index}`}
          />
        ))}
      </div>
    </div>
  );
}