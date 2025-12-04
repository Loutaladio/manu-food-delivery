import { Header } from "@/components/Header";
import { BottomNav } from "@/components/BottomNav";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Github, Linkedin, Mail, Globe, Code } from "lucide-react";

export default function Developer() {
  return (
    <div className="min-h-screen bg-background pb-20 md:pb-0">
      <Header />

      <main className="container py-12 max-w-4xl">
        <div className="space-y-8">
          {/* Hero Section */}
          <div className="text-center space-y-4">
            <div className="w-32 h-32 mx-auto rounded-full bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center">
              <Code className="h-16 w-16 text-primary-foreground" />
            </div>
            <h1 className="text-4xl font-bold">Loutaladio Danick Arcel</h1>
            <p className="text-xl text-muted-foreground">
              Développeur Full-Stack | Créateur de Manu.com
            </p>
          </div>

          {/* About Section */}
          <Card>
            <CardHeader>
              <CardTitle>À propos du développeur</CardTitle>
            </CardHeader>
            <CardContent className="prose prose-sm max-w-none">
              <p>
                Je suis <strong>Loutaladio Danick Arcel</strong>, développeur Full-Stack passionné par le web, 
                la cybersécurité et l'innovation numérique en Afrique. Actuellement étudiant en génie informatique, 
                je me spécialise dans la création d'applications web modernes et performantes.
              </p>
              <p>
                <strong>Manu.com</strong> est une plateforme de livraison de nourriture que j'ai développée 
                pour faciliter la commande de plats traditionnels africains, notamment du Congo Brazzaville. 
                Cette application combine une interface utilisateur intuitive avec des fonctionnalités avancées 
                de gestion de commandes et de paiement.
              </p>
            </CardContent>
          </Card>

          {/* Skills Section */}
          <Card>
            <CardHeader>
              <CardTitle>Compétences techniques</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {[
                  "React",
                  "TypeScript",
                  "Node.js",
                  "Express",
                  "tRPC",
                  "MySQL",
                  "TailwindCSS",
                  "Drizzle ORM",
                  "Git & GitHub",
                ].map((skill) => (
                  <div
                    key={skill}
                    className="px-4 py-2 bg-primary/10 rounded-lg text-center font-medium"
                  >
                    {skill}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Project Details */}
          <Card>
            <CardHeader>
              <CardTitle>À propos de Manu.com</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h3 className="font-semibold mb-2">Technologies utilisées</h3>
                <p className="text-muted-foreground">
                  Frontend: React 19, TypeScript, TailwindCSS 4, Wouter<br />
                  Backend: Node.js, Express, tRPC 11<br />
                  Base de données: MySQL avec Drizzle ORM<br />
                  Authentification: OAuth 2.0
                </p>
              </div>
              <div>
                <h3 className="font-semibold mb-2">Fonctionnalités principales</h3>
                <ul className="list-disc list-inside text-muted-foreground space-y-1">
                  <li>Catalogue de plats avec recherche et filtrage</li>
                  <li>Système de panier et de commandes</li>
                  <li>Gestion des favoris</li>
                  <li>Profil utilisateur avec solde</li>
                  <li>Historique des commandes</li>
                  <li>Interface responsive (mobile-first)</li>
                </ul>
              </div>
            </CardContent>
          </Card>

          {/* Contact Section */}
          <Card>
            <CardHeader>
              <CardTitle>Me contacter</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-4">
                <Button variant="outline" asChild>
                  <a
                    href="https://github.com/Loutaladio"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="gap-2"
                  >
                    <Github className="h-4 w-4" />
                    GitHub
                  </a>
                </Button>
                <Button variant="outline" asChild>
                  <a
                    href="mailto:contact@loutaladio.dev"
                    className="gap-2"
                  >
                    <Mail className="h-4 w-4" />
                    Email
                  </a>
                </Button>
                <Button variant="outline" asChild>
                  <a
                    href="https://linkedin.com/in/loutaladio"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="gap-2"
                  >
                    <Linkedin className="h-4 w-4" />
                    LinkedIn
                  </a>
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* SEO Schema */}
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "Person",
                name: "Loutaladio Danick Arcel",
                jobTitle: "Développeur Full-Stack",
                description:
                  "Développeur Full-Stack passionné par le web, la cybersécurité et l'innovation numérique en Afrique. Créateur de Manu.com, plateforme de livraison de nourriture.",
                url: window.location.origin + "/developer",
                sameAs: [
                  "https://github.com/Loutaladio",
                  "https://linkedin.com/in/loutaladio",
                ],
                knowsAbout: [
                  "React",
                  "TypeScript",
                  "Node.js",
                  "Web Development",
                  "Full-Stack Development",
                ],
                alumniOf: {
                  "@type": "EducationalOrganization",
                  name: "École de Génie Informatique",
                },
              }),
            }}
          />
        </div>
      </main>

      <BottomNav />
    </div>
  );
}
