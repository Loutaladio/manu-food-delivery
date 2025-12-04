import { Link } from "wouter";
import { Github, Heart } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t bg-background mt-auto">
      <div className="container py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* About */}
          <div>
            <h3 className="font-semibold text-lg mb-3">Manu.com</h3>
            <p className="text-sm text-muted-foreground">
              Plateforme de livraison de nourriture spécialisée dans les plats traditionnels 
              africains, notamment du Congo Brazzaville.
            </p>
          </div>

          {/* Links */}
          <div>
            <h3 className="font-semibold text-lg mb-3">Liens rapides</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/">
                  <a className="text-muted-foreground hover:text-primary transition-colors">
                    Accueil
                  </a>
                </Link>
              </li>
              <li>
                <Link href="/favorites">
                  <a className="text-muted-foreground hover:text-primary transition-colors">
                    Favoris
                  </a>
                </Link>
              </li>
              <li>
                <Link href="/orders">
                  <a className="text-muted-foreground hover:text-primary transition-colors">
                    Mes commandes
                  </a>
                </Link>
              </li>
              <li>
                <Link href="/developer">
                  <a className="text-muted-foreground hover:text-primary transition-colors">
                    À propos du développeur
                  </a>
                </Link>
              </li>
            </ul>
          </div>

          {/* Developer */}
          <div>
            <h3 className="font-semibold text-lg mb-3">Développeur</h3>
            <p className="text-sm text-muted-foreground mb-3">
              Développé avec <Heart className="inline h-3 w-3 text-red-500" /> par{" "}
              <Link href="/developer">
                <a className="font-medium text-primary hover:underline">
                  Loutaladio Danick Arcel
                </a>
              </Link>
            </p>
            <div className="flex gap-3">
              <a
                href="https://github.com/Loutaladio"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors"
                aria-label="GitHub"
              >
                <Github className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t mt-8 pt-6 text-center text-sm text-muted-foreground">
          <p>
            © {new Date().getFullYear()} Manu.com. Tous droits réservés. 
            Développé par <Link href="/developer">
              <a className="text-primary hover:underline">Loutaladio Danick Arcel</a>
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
