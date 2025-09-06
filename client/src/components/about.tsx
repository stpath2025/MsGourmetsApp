export default function About() {
  return (
    <section id="apropos" className="py-16 bg-muted">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="lg:order-first">
            <img 
              src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600" 
              alt="Préparation artisanale de cookies"
              className="rounded-xl shadow-lg w-full h-auto"
            />
          </div>
          <div>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-6">
              L'Art du Cookie Artisanal
            </h2>
            <p className="text-muted-foreground text-lg mb-6">
              Depuis 2020, MS Gourmets cultive la passion des cookies artisanaux. Chaque recette est 
              développée avec soin, utilisant uniquement des ingrédients premium sourcés localement 
              quand c'est possible.
            </p>
            <p className="text-muted-foreground text-lg mb-8">
              Notre engagement : vous offrir des cookies qui racontent une histoire, celle du goût 
              authentique et du savoir-faire français.
            </p>
            <div className="grid grid-cols-2 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary mb-2" data-testid="stat-artisanal">100%</div>
                <div className="text-sm text-muted-foreground">Artisanal</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary mb-2" data-testid="stat-delivery">48h</div>
                <div className="text-sm text-muted-foreground">Livraison max</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
