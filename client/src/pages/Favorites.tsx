import { Header } from "@/components/Header";
import { BottomNav } from "@/components/BottomNav";
import { DishCard } from "@/components/DishCard";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";
import { Heart } from "lucide-react";
import { useLocation } from "wouter";
import { useAuth } from "@/_core/hooks/useAuth";
import { getLoginUrl } from "@/const";

export default function Favorites() {
  const [, setLocation] = useLocation();
  const { isAuthenticated } = useAuth();

  const { data: favorites, isLoading } = trpc.favorites.list.useQuery(undefined, {
    enabled: isAuthenticated,
  });

  const utils = trpc.useUtils();
  const addToCart = trpc.cart.add.useMutation({
    onSuccess: () => {
      toast.success("Plat ajouté au panier");
      utils.cart.items.invalidate();
    },
  });

  const handleAddToCart = (dishId: number) => {
    if (!isAuthenticated) {
      toast.error("Veuillez vous connecter");
      window.location.href = getLoginUrl();
      return;
    }
    addToCart.mutate({ dishId, quantity: 1 });
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-background pb-20 md:pb-0">
        <Header />
        <main className="container py-12">
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-12">
              <Heart className="h-16 w-16 text-muted-foreground mb-4" />
              <p className="text-lg font-medium mb-2">Connectez-vous pour voir vos favoris</p>
              <Button onClick={() => window.location.href = getLoginUrl()}>
                Se connecter
              </Button>
            </CardContent>
          </Card>
        </main>
        <BottomNav />
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin h-8 w-8 border-4 border-primary border-t-transparent rounded-full" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pb-20 md:pb-0">
      <Header />

      <main className="container py-6">
        <div className="flex items-center gap-3 mb-6">
          <Heart className="h-6 w-6 text-primary" />
          <h1 className="text-2xl font-bold">Mes Favoris</h1>
        </div>

        {!favorites || favorites.length === 0 ? (
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-12">
              <Heart className="h-16 w-16 text-muted-foreground mb-4" />
              <p className="text-lg font-medium mb-2">Aucun favori pour le moment</p>
              <p className="text-muted-foreground mb-4">
                Ajoutez des plats à vos favoris pour les retrouver facilement
              </p>
              <Button onClick={() => setLocation("/")}>
                Découvrir les plats
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {favorites.map((fav) => {
              if (!fav.dish) return null;
              return (
                <DishCard
                  key={fav.id}
                  dish={fav.dish}
                  onAddToCart={handleAddToCart}
                />
              );
            })}
          </div>
        )}
      </main>

      <BottomNav />
    </div>
  );
}
