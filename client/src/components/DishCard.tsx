import { Clock, Flame, Leaf, Star } from "lucide-react";
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Link } from "wouter";
import type { Dish } from "../../../drizzle/schema";

interface DishCardProps {
  dish: Dish;
  onAddToCart?: (dishId: number) => void;
}

export function DishCard({ dish, onAddToCart }: DishCardProps) {
  const rating = dish.rating ? (dish.rating / 10).toFixed(1) : "0.0";
  const price = (dish.price / 100).toFixed(0);

  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow">
      <Link href={`/dish/${dish.id}`}>
        <div className="relative aspect-[4/3] overflow-hidden cursor-pointer">
          <img
            src={dish.image}
            alt={dish.name}
            className="object-cover w-full h-full hover:scale-105 transition-transform duration-300"
          />
          {dish.prepTime && (
            <Badge className="absolute top-2 right-2 bg-primary text-primary-foreground gap-1">
              <Clock className="h-3 w-3" />
              {dish.prepTime}-{dish.prepTime + 5} minutes
            </Badge>
          )}
        </div>
      </Link>

      <CardContent className="p-4">
        <div className="space-y-2">
          {/* Title and rating */}
          <div className="flex items-start justify-between gap-2">
            <Link href={`/dish/${dish.id}`}>
              <h3 className="font-semibold text-base line-clamp-1 cursor-pointer hover:text-primary">
                {dish.name}
              </h3>
            </Link>
            <div className="flex items-center gap-1 text-sm">
              <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
              <span className="font-medium">{rating}</span>
              <span className="text-muted-foreground">({dish.ratingCount})</span>
            </div>
          </div>

          {/* Nutritional info */}
          <div className="flex items-center gap-3 text-xs text-muted-foreground">
            {dish.calories && <span>Calories {dish.calories}g</span>}
            {dish.proteins && <span>Protéines {dish.proteins}g</span>}
            {dish.carbs && <span>Glucides {dish.carbs}g</span>}
          </div>

          {/* Icons */}
          <div className="flex items-center gap-2">
            {dish.isSpicy === 1 && (
              <div className="flex items-center gap-1 text-xs text-orange-500">
                <Flame className="h-3 w-3" />
                <span>Épicé</span>
              </div>
            )}
            {dish.isVegetarian === 1 && (
              <div className="flex items-center gap-1 text-xs text-green-600">
                <Leaf className="h-3 w-3" />
                <span>Végétarien</span>
              </div>
            )}
          </div>

          {/* Price and add to cart */}
          <div className="flex items-center justify-between pt-2">
            <div className="flex flex-col">
              <span className="text-lg font-bold text-primary">{price} XAF</span>
            </div>
            <Button
              size="sm"
              onClick={(e) => {
                e.preventDefault();
                onAddToCart?.(dish.id);
              }}
            >
              Ajouter
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
