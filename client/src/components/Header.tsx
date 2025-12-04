import { Bell, Search, ShoppingCart, User } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { useAuth } from "@/_core/hooks/useAuth";
import { Link } from "wouter";
import { trpc } from "@/lib/trpc";

interface HeaderProps {
  onSearchChange?: (query: string) => void;
}

export function Header({ onSearchChange }: HeaderProps) {
  const { user, isAuthenticated } = useAuth();
  const { data: balance } = trpc.balance.get.useQuery(undefined, {
    enabled: isAuthenticated,
  });
  const { data: cartItems } = trpc.cart.items.useQuery(undefined, {
    enabled: isAuthenticated,
  });

  const cartCount = cartItems?.length || 0;
  const userBalance = balance ? (balance.balance / 100).toFixed(0) : "0";

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between gap-4">
        {/* Logo */}
        <Link href="/">
          <div className="flex items-center gap-2 cursor-pointer">
            <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-sm">M</span>
            </div>
            <span className="font-bold text-lg">Manu.com</span>
          </div>
        </Link>

        {/* Search bar */}
        <div className="flex-1 max-w-md mx-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Recherchez vos plats"
              className="pl-10"
              onChange={(e) => onSearchChange?.(e.target.value)}
            />
          </div>
        </div>

        {/* Right side actions */}
        <div className="flex items-center gap-3">
          {isAuthenticated && user ? (
            <>
              {/* User info */}
              <Link href="/profile">
                <Button variant="ghost" size="sm" className="gap-2">
                  <User className="h-4 w-4" />
                  <div className="flex flex-col items-start">
                    <span className="text-xs font-medium">{user.name || "Name user"}</span>
                    <span className="text-xs text-muted-foreground">
                      solde: XAF {userBalance}
                    </span>
                  </div>
                </Button>
              </Link>

              {/* Notifications */}
              <Button variant="ghost" size="icon">
                <Bell className="h-5 w-5" />
              </Button>

              {/* Cart */}
              <Link href="/cart">
                <Button variant="ghost" size="icon" className="relative">
                  <ShoppingCart className="h-5 w-5" />
                  {cartCount > 0 && (
                    <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-primary text-primary-foreground text-xs flex items-center justify-center">
                      {cartCount}
                    </span>
                  )}
                </Button>
              </Link>
            </>
          ) : (
            <Link href="/login">
              <Button>Se connecter</Button>
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
