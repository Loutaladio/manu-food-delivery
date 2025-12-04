import { Header } from "@/components/Header";
import { BottomNav } from "@/components/BottomNav";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { TrendingUp } from "lucide-react";
import { useLocation } from "wouter";
import { toast } from "sonner";

export default function Finance() {
  const [, setLocation] = useLocation();

  return (
    <div className="min-h-screen bg-background pb-20 md:pb-0">
      <Header />

      <main className="container py-12">
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12">
            <TrendingUp className="h-16 w-16 text-primary mb-4" />
            <p className="text-lg font-medium mb-2">Finances et statistiques</p>
            <p className="text-muted-foreground mb-4 text-center">
              Cette fonctionnalité sera bientôt disponible
            </p>
            <Button onClick={() => {
              toast.info("Fonctionnalité en cours de développement");
              setLocation("/");
            }}>
              Retour à l'accueil
            </Button>
          </CardContent>
        </Card>
      </main>

      <BottomNav />
    </div>
  );
}
