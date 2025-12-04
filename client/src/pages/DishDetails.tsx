import { useRoute, useLocation } from "wouter";
import { Header } from "@/components/Header";
import { BottomNav } from "@/components/BottomNav";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";
import { ArrowLeft, Clock, Flame, Heart, Leaf, Minus, Plus, Star } from "lucide-react";
import { useState } from "react";
import { useAuth } from "@/_core/hooks/useAuth";
import { getLoginUrl } from "@/const";

export default function DishDetails() {
  const [, params] = useRoute("/dish/:id");
  const [, setLocation] = useLocation();
  const dishId = params?.id ? parseInt(params.id) : 0;
  const [quantity, setQuantity] = useState(1);
  const { isAuthenticated } = useAuth();

  const { data: dish, isLoading } = trpc.dishes.byId.useQuery({ id: dishId });

  const utils = trpc.useUtils();
  const addToCart = trpc.cart.add.useMutation({
    onSuccess: () => {
      toast.success("Plat ajouté au panier");
      utils.cart.items.invalidate();
      setLocation("/cart");
    },
    onError: () => {
      toast.error("Erreur lors de l'ajout au panier");
    },
  });

  const addToFavorites = trpc.favorites.add.useMutation({
    onSuccess: () => {
      toast.success("Ajouté aux favoris");
      utils.favorites.list.invalidate();
    },
  });

  const handleAddToCart = () => {
    if (!isAuthenticated) {
      toast.error("Veuillez vous connecter");
      window.location.href = getLoginUrl();
      return;
    }
    addToCart.mutate({ dishId, quantity });
  };

  const handleAddToFavorites = () => {
    if (!isAuthenticated) {
      toast.error("Veuillez vous connecter");
      window.location.href = getLoginUrl();
      return;
    }
    addToFavorites.mutate({ dishId });
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin h-8 w-8 border-4 border-primary border-t-transparent rounded-full" />
      </div>
    );
  }

  if (!dish) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4">
        <p className="text-muted-foreground">Plat non trouvé</p>
        <Button onClick={() => setLocation("/")}>Retour à l'accueil</Button>
      </div>
    );
  }

  const rating = dish.rating ? (dish.rating / 10).toFixed(1) : "0.0";
  const price = (dish.price / 100).toFixed(0);
  const totalPrice = ((dish.price * quantity) / 100).toFixed(0);

  return (
    <div className="min-h-screen bg-background pb-20 md:pb-0">
      <Header />

      <main className="container py-6 max-w-4xl">
        {/* Back button */}
        <Button
          variant="ghost"
          size="sm"
          className="mb-4"
          onClick={() => setLocation("/")}
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Retour
        </Button>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Image */}
          <div className="relative aspect-square rounded-lg overflow-hidden">
            <img
              src={dish.image}
              alt={dish.name}
              className="w-full h-full object-cover"
            />
            {dish.prepTime && (
              <Badge className="absolute top-4 right-4 bg-primary text-primary-foreground gap-1">
                <Clock className="h-3 w-3" />
                {dish.prepTime}-{dish.prepTime + 5} min
              </Badge>
            )}
            <Button
              variant="secondary"
              size="icon"
              className="absolute top-4 left-4"
              onClick={handleAddToFavorites}
            >
              <Heart className="h-5 w-5" />
            </Button>
          </div>

          {/* Details */}
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-bold mb-2">{dish.name}</h1>
              <div className="flex items-center gap-2 mb-4">
                <div className="flex items-center gap-1">
                  <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                  <span className="font-semibold">{rating}</span>
                  <span className="text-muted-foreground">({dish.ratingCount} avis)</span>
                </div>
              </div>
              {dish.description && (
                <p className="text-muted-foreground">{dish.description}</p>
              )}
            </div>

            {/* Nutritional Info */}
            <Card>
              <CardContent className="p-4">
                <h3 className="font-semibold mb-3">Informations nutritionnelles</h3>
                <div className="grid grid-cols-3 gap-4 text-center">
                  {dish.calories && (
                    <div>
                      <p className="text-2xl font-bold text-primary">{dish.calories}</p>
                      <p className="text-sm text-muted-foreground">Calories</p>
                    </div>
                  )}
                  {dish.proteins && (
                    <div>
                      <p className="text-2xl font-bold text-primary">{dish.proteins}g</p>
                      <p className="text-sm text-muted-foreground">Protéines</p>
                    </div>
                  )}
                  {dish.carbs && (
                    <div>
                      <p className="text-2xl font-bold text-primary">{dish.carbs}g</p>
                      <p className="text-sm text-muted-foreground">Glucides</p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Tags */}
            <div className="flex gap-2">
              {dish.isSpicy === 1 && (
                <Badge variant="secondary" className="gap-1">
                  <Flame className="h-3 w-3" />
                  Épicé
                </Badge>
              )}
              {dish.isVegetarian === 1 && (
                <Badge variant="secondary" className="gap-1">
                  <Leaf className="h-3 w-3" />
                  Végétarien
                </Badge>
              )}
              {dish.isPopular === 1 && (
                <Badge variant="secondary">Populaire</Badge>
              )}
            </div>

            {/* Quantity and Price */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="font-semibold">Quantité</span>
                <div className="flex items-center gap-3">
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  >
                    <Minus className="h-4 w-4" />
                  </Button>
                  <span className="w-12 text-center font-semibold">{quantity}</span>
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => setQuantity(quantity + 1)}
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              <div className="flex items-center justify-between text-lg">
                <span className="font-semibold">Prix total</span>
                <span className="text-2xl font-bold text-primary">{totalPrice} XAF</span>
              </div>

              <Button
                className="w-full"
                size="lg"
                onClick={handleAddToCart}
                disabled={addToCart.isPending}
              >
                Ajouter au panier
              </Button>
            </div>
          </div>
        </div>
      </main>

      <BottomNav />
    </div>
  );
}
