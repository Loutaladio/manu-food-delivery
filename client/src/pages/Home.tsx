import { useState } from "react";
import { Header } from "@/components/Header";
import { BottomNav } from "@/components/BottomNav";
import { DishCard } from "@/components/DishCard";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";
import { Loader2, ChevronLeft, ChevronRight } from "lucide-react";
import { useAuth } from "@/_core/hooks/useAuth";
import { getLoginUrl } from "@/const";

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const { isAuthenticated } = useAuth();

  // Queries
  const { data: categories, isLoading: categoriesLoading } = trpc.categories.list.useQuery();
  const { data: dishes, isLoading: dishesLoading } = trpc.dishes.list.useQuery();
  const { data: popularDishes } = trpc.dishes.popular.useQuery();
  const { data: searchResults } = trpc.dishes.search.useQuery(
    { query: searchQuery },
    { enabled: searchQuery.length > 0 }
  );

  // Mutations
  const utils = trpc.useUtils();
  const addToCart = trpc.cart.add.useMutation({
    onSuccess: () => {
      toast.success("Plat ajouté au panier");
      utils.cart.items.invalidate();
    },
    onError: () => {
      toast.error("Erreur lors de l'ajout au panier");
    },
  });

  const handleAddToCart = (dishId: number) => {
    if (!isAuthenticated) {
      toast.error("Veuillez vous connecter pour ajouter au panier");
      window.location.href = getLoginUrl();
      return;
    }
    addToCart.mutate({ dishId, quantity: 1 });
  };

  const displayedDishes = searchQuery ? searchResults : dishes;

  return (
    <div className="min-h-screen bg-background pb-20 md:pb-0">
      <Header onSearchChange={setSearchQuery} />

      <main className="container py-6 space-y-8">
        {/* Categories Section */}
        {!searchQuery && (
          <section>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold">Catégories</h2>
            </div>
            {categoriesLoading ? (
              <div className="flex justify-center py-8">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
              </div>
            ) : (
              <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
                {categories?.map((category) => (
                  <button
                    key={category.id}
                    className="flex flex-col items-center gap-2 min-w-[80px] group"
                  >
                    <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-border group-hover:border-primary transition-colors">
                      <img
                        src={category.image || "https://via.placeholder.com/80"}
                        alt={category.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <span className="text-sm font-medium text-center line-clamp-1">
                      {category.name}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </section>
        )}

        {/* Recent/Popular Section */}
        {!searchQuery && popularDishes && popularDishes.length > 0 && (
          <section>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-primary">Recents</h2>
              <Button variant="link" className="text-primary">
                Voir plus
              </Button>
            </div>
            <div className="relative">
              <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide snap-x snap-mandatory">
                {popularDishes.slice(0, 3).map((dish) => (
                  <Card
                    key={dish.id}
                    className="min-w-[280px] snap-start bg-primary/10 border-primary/20 overflow-hidden"
                  >
                    <div className="relative aspect-video">
                      <img
                        src={dish.image}
                        alt={dish.name}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4">
                        <h3 className="font-semibold text-white">{dish.name}</h3>
                        <p className="text-sm text-white/90">XAF {(dish.price / 100).toFixed(0)}</p>
                      </div>
                      <Button
                        size="sm"
                        className="absolute top-2 right-2"
                        onClick={() => handleAddToCart(dish.id)}
                      >
                        Classer
                      </Button>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Main Dishes Section */}
        <section>
          <div className="mb-4">
            <h2 className="text-xl font-semibold mb-2">
              {searchQuery ? "Résultats de recherche" : "Plats du Congo Brazzaville"}
            </h2>
            {!searchQuery && (
              <p className="text-sm text-muted-foreground">
                Des plats équilibrés et Saine à votre demande, disponible sous commande livrée
              </p>
            )}
          </div>

          {dishesLoading ? (
            <div className="flex justify-center py-12">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
          ) : displayedDishes && displayedDishes.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {displayedDishes.map((dish) => (
                <DishCard key={dish.id} dish={dish} onAddToCart={handleAddToCart} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-muted-foreground">Aucun plat trouvé</p>
            </div>
          )}
        </section>
      </main>

      <BottomNav />
    </div>
  );
}
