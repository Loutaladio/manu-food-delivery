import { Header } from "@/components/Header";
import { BottomNav } from "@/components/BottomNav";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";
import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { useLocation } from "wouter";
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function Cart() {
  const [, setLocation] = useLocation();
  const [deliveryAddress, setDeliveryAddress] = useState("");

  const { data: cartItems, isLoading } = trpc.cart.items.useQuery();
  const utils = trpc.useUtils();

  const updateQuantity = trpc.cart.updateQuantity.useMutation({
    onSuccess: () => {
      utils.cart.items.invalidate();
    },
  });

  const removeItem = trpc.cart.remove.useMutation({
    onSuccess: () => {
      toast.success("Article retiré du panier");
      utils.cart.items.invalidate();
    },
  });

  const createOrder = trpc.orders.create.useMutation({
    onSuccess: () => {
      toast.success("Commande créée avec succès!");
      utils.cart.items.invalidate();
      setLocation("/orders");
    },
    onError: () => {
      toast.error("Erreur lors de la création de la commande");
    },
  });

  const handleQuantityChange = (cartItemId: number, newQuantity: number) => {
    if (newQuantity < 1) return;
    updateQuantity.mutate({ cartItemId, quantity: newQuantity });
  };

  const handleRemove = (cartItemId: number) => {
    removeItem.mutate({ cartItemId });
  };

  const handleCheckout = () => {
    if (!deliveryAddress.trim()) {
      toast.error("Veuillez entrer une adresse de livraison");
      return;
    }

    if (!cartItems || cartItems.length === 0) {
      toast.error("Votre panier est vide");
      return;
    }

    const items = cartItems.map((item) => ({
      dishId: item.dish!.id,
      dishName: item.dish!.name,
      dishPrice: item.dish!.price,
      quantity: item.quantity,
    }));

    const totalAmount = cartItems.reduce(
      (sum, item) => sum + (item.dish?.price || 0) * item.quantity,
      0
    );

    createOrder.mutate({
      totalAmount,
      deliveryAddress,
      items,
    });
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin h-8 w-8 border-4 border-primary border-t-transparent rounded-full" />
      </div>
    );
  }

  const totalAmount = cartItems?.reduce(
    (sum, item) => sum + (item.dish?.price || 0) * item.quantity,
    0
  ) || 0;

  const totalPrice = (totalAmount / 100).toFixed(0);

  return (
    <div className="min-h-screen bg-background pb-20 md:pb-0">
      <Header />

      <main className="container py-6 max-w-4xl">
        <div className="flex items-center gap-3 mb-6">
          <ShoppingBag className="h-6 w-6 text-primary" />
          <h1 className="text-2xl font-bold">Mon Panier</h1>
        </div>

        {!cartItems || cartItems.length === 0 ? (
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-12">
              <ShoppingBag className="h-16 w-16 text-muted-foreground mb-4" />
              <p className="text-lg font-medium mb-2">Votre panier est vide</p>
              <p className="text-muted-foreground mb-4">Ajoutez des plats pour commencer</p>
              <Button onClick={() => setLocation("/")}>
                Découvrir les plats
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="grid md:grid-cols-3 gap-6">
            {/* Cart Items */}
            <div className="md:col-span-2 space-y-4">
              {cartItems.map((item) => {
                if (!item.dish) return null;
                const price = (item.dish.price / 100).toFixed(0);
                const subtotal = ((item.dish.price * item.quantity) / 100).toFixed(0);

                return (
                  <Card key={item.id}>
                    <CardContent className="p-4">
                      <div className="flex gap-4">
                        <img
                          src={item.dish.image}
                          alt={item.dish.name}
                          className="w-24 h-24 object-cover rounded-lg"
                        />
                        <div className="flex-1">
                          <h3 className="font-semibold mb-1">{item.dish.name}</h3>
                          <p className="text-sm text-muted-foreground mb-2">
                            {price} XAF
                          </p>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <Button
                                variant="outline"
                                size="icon"
                                className="h-8 w-8"
                                onClick={() =>
                                  handleQuantityChange(item.id, item.quantity - 1)
                                }
                              >
                                <Minus className="h-3 w-3" />
                              </Button>
                              <span className="w-8 text-center font-medium">
                                {item.quantity}
                              </span>
                              <Button
                                variant="outline"
                                size="icon"
                                className="h-8 w-8"
                                onClick={() =>
                                  handleQuantityChange(item.id, item.quantity + 1)
                                }
                              >
                                <Plus className="h-3 w-3" />
                              </Button>
                            </div>
                            <div className="flex items-center gap-3">
                              <span className="font-semibold">{subtotal} XAF</span>
                              <Button
                                variant="ghost"
                                size="icon"
                                className="h-8 w-8 text-destructive"
                                onClick={() => handleRemove(item.id)}
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>

            {/* Order Summary */}
            <div className="md:col-span-1">
              <Card className="sticky top-20">
                <CardContent className="p-6 space-y-4">
                  <h2 className="text-lg font-semibold">Résumé de la commande</h2>

                  <div className="space-y-2">
                    <Label htmlFor="address">Adresse de livraison</Label>
                    <Input
                      id="address"
                      placeholder="Entrez votre adresse"
                      value={deliveryAddress}
                      onChange={(e) => setDeliveryAddress(e.target.value)}
                    />
                  </div>

                  <div className="border-t pt-4 space-y-2">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Sous-total</span>
                      <span>{totalPrice} XAF</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Livraison</span>
                      <span>Gratuit</span>
                    </div>
                    <div className="flex justify-between text-lg font-bold pt-2 border-t">
                      <span>Total</span>
                      <span className="text-primary">{totalPrice} XAF</span>
                    </div>
                  </div>

                  <Button
                    className="w-full"
                    size="lg"
                    onClick={handleCheckout}
                    disabled={createOrder.isPending}
                  >
                    Commander
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        )}
      </main>

      <BottomNav />
    </div>
  );
}
