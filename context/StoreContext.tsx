"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  useSyncExternalStore,
} from "react";
import { getProductById } from "@/lib/api-contract";
import { PROMO_CODES } from "@/data/offers";
import type { CartItem, OrderSummary } from "@/types/store";

export interface ToastMessage {
  id: string;
  title: string;
  description?: string;
  variant?: "default" | "success" | "warning";
}

interface PersistedStore {
  cart: CartItem[];
  wishlist: string[];
  appliedPromoCode: string | null;
}

interface StoreContextValue {
  cart: CartItem[];
  wishlist: string[];
  appliedPromoCode: string | null;
  isHydrated: boolean;
  isWishlistOpen: boolean;
  isAccountOpen: boolean;
  setIsWishlistOpen: (open: boolean) => void;
  setIsAccountOpen: (open: boolean) => void;
  addToCart: (productId: string, quantity?: number, variantLabel?: string) => void;
  updateCartQuantity: (
    productId: string,
    quantity: number,
    variantLabel?: string
  ) => void;
  removeFromCart: (productId: string, variantLabel?: string) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;
  applyPromoCode: (code: string) => { ok: boolean; message: string };
  removePromoCode: () => void;
  cartCount: number;
  wishlistCount: number;
  subtotal: number;
  discountAmount: number;
  shippingFee: number;
  total: number;
  toasts: ToastMessage[];
  showToast: (
    title: string,
    description?: string,
    variant?: "default" | "success" | "warning"
  ) => void;
  dismissToast: (id: string) => void;
  lastOrder: OrderSummary | null;
  setLastOrder: (order: OrderSummary | null) => void;
}

const StoreContext = createContext<StoreContextValue | undefined>(undefined);

const STORAGE_KEY = "mycanon_store_v1";
const STORE_EVENT = "mycanon-store-change";

const DEFAULT_PERSISTED: PersistedStore = {
  cart: [
    {
      productId: "prod-01",
      variantLabel: "Olive Wood (8mm)",
      quantity: 1,
    },
    {
      productId: "prod-14",
      variantLabel: "Standard Maroon Velvet Hamper",
      quantity: 1,
    },
  ],
  wishlist: ["prod-08", "prod-04"],
  appliedPromoCode: null,
};

const DEFAULT_JSON = JSON.stringify(DEFAULT_PERSISTED);
const SERVER_SNAPSHOT_JSON = JSON.stringify({
  cart: [],
  wishlist: [],
  appliedPromoCode: null,
});

let memoryFallbackJson = DEFAULT_JSON;

function subscribeStore(callback: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  const handler = () => callback();
  window.addEventListener("storage", handler);
  window.addEventListener(STORE_EVENT, handler);
  return () => {
    window.removeEventListener("storage", handler);
    window.removeEventListener(STORE_EVENT, handler);
  };
}

function getClientSnapshot(): string {
  if (typeof window === "undefined") return SERVER_SNAPSHOT_JSON;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_JSON;
    return raw;
  } catch {
    return memoryFallbackJson;
  }
}

function getServerSnapshot(): string {
  return SERVER_SNAPSHOT_JSON;
}

function subscribeHydration(): () => void {
  return () => {};
}

function writeStore(next: PersistedStore) {
  const serialized = JSON.stringify(next);
  memoryFallbackJson = serialized;
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(STORAGE_KEY, serialized);
    } catch {
      // ignore storage quota errors
    }
    window.dispatchEvent(new Event(STORE_EVENT));
  }
}

function parseStoreJson(raw: string): PersistedStore {
  try {
    const parsed = JSON.parse(raw) as Partial<PersistedStore>;
    return {
      cart: Array.isArray(parsed.cart) ? parsed.cart : [],
      wishlist: Array.isArray(parsed.wishlist) ? parsed.wishlist : [],
      appliedPromoCode:
        typeof parsed.appliedPromoCode === "string"
          ? parsed.appliedPromoCode
          : null,
    };
  } catch {
    return DEFAULT_PERSISTED;
  }
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const rawSnapshot = useSyncExternalStore(
    subscribeStore,
    getClientSnapshot,
    getServerSnapshot
  );
  const isHydrated = useSyncExternalStore(
    subscribeHydration,
    () => true,
    () => false
  );

  const persisted = useMemo(() => parseStoreJson(rawSnapshot), [rawSnapshot]);
  const { cart, wishlist, appliedPromoCode } = persisted;

  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isAccountOpen, setIsAccountOpen] = useState(false);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [lastOrder, setLastOrder] = useState<OrderSummary | null>(null);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const showToast = useCallback(
    (
      title: string,
      description?: string,
      variant: "default" | "success" | "warning" = "success"
    ) => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setToasts((prev) => [...prev.slice(-2), { id, title, description, variant }]);
      window.setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 3200);
    },
    []
  );

  const addToCart = useCallback(
    (productId: string, quantity = 1, variantLabel?: string) => {
      const product = getProductById(productId);
      if (!product) return;
      const resolvedVariant =
        variantLabel || product.variants?.[0]?.label || undefined;

      const current = parseStoreJson(getClientSnapshot());
      const idx = current.cart.findIndex(
        (item) =>
          item.productId === productId &&
          (item.variantLabel || undefined) === resolvedVariant
      );
      const nextCart =
        idx > -1
          ? current.cart.map((item, i) =>
              i === idx ? { ...item, quantity: item.quantity + quantity } : item
            )
          : [
              ...current.cart,
              { productId, variantLabel: resolvedVariant, quantity },
            ];

      writeStore({ ...current, cart: nextCart });
      showToast("Added to Cart", `${product.name} (${quantity}x)`, "success");
    },
    [showToast]
  );

  const updateCartQuantity = useCallback(
    (productId: string, quantity: number, variantLabel?: string) => {
      const current = parseStoreJson(getClientSnapshot());
      const nextCart =
        quantity <= 0
          ? current.cart.filter(
              (item) =>
                !(
                  item.productId === productId &&
                  (item.variantLabel || undefined) === (variantLabel || undefined)
                )
            )
          : current.cart.map((item) =>
              item.productId === productId &&
              (item.variantLabel || undefined) === (variantLabel || undefined)
                ? { ...item, quantity }
                : item
            );
      writeStore({ ...current, cart: nextCart });
    },
    []
  );

  const removeFromCart = useCallback(
    (productId: string, variantLabel?: string) => {
      const current = parseStoreJson(getClientSnapshot());
      const nextCart = current.cart.filter(
        (item) =>
          !(
            item.productId === productId &&
            (item.variantLabel || undefined) === (variantLabel || undefined)
          )
      );
      writeStore({ ...current, cart: nextCart });
    },
    []
  );

  const clearCart = useCallback(() => {
    const current = parseStoreJson(getClientSnapshot());
    writeStore({ ...current, cart: [], appliedPromoCode: null });
  }, []);

  const toggleWishlist = useCallback(
    (productId: string) => {
      const product = getProductById(productId);
      const current = parseStoreJson(getClientSnapshot());
      const exists = current.wishlist.includes(productId);
      const nextWishlist = exists
        ? current.wishlist.filter((id) => id !== productId)
        : [...current.wishlist, productId];

      writeStore({ ...current, wishlist: nextWishlist });

      if (product) {
        showToast(
          exists ? "Removed from Wishlist" : "Saved to Wishlist",
          product.name,
          exists ? "default" : "success"
        );
      }
    },
    [showToast]
  );

  const isInWishlist = useCallback(
    (productId: string) => wishlist.includes(productId),
    [wishlist]
  );

  const subtotal = useMemo(() => {
    return cart.reduce((sum, item) => {
      const product = getProductById(item.productId);
      if (!product) return sum;
      const variant = product.variants?.find(
        (v) => v.label === item.variantLabel
      );
      const unitPrice = product.price + (variant?.priceDelta ?? 0);
      return sum + unitPrice * item.quantity;
    }, 0);
  }, [cart]);

  const discountAmount = useMemo(() => {
    if (!appliedPromoCode) return 0;
    const promo = PROMO_CODES[appliedPromoCode];
    if (!promo || subtotal < promo.minOrder) return 0;
    return Math.round((subtotal * promo.percent) / 100);
  }, [appliedPromoCode, subtotal]);

  const shippingFee = useMemo(() => {
    if (cart.length === 0) return 0;
    return subtotal - discountAmount >= 1499 ? 0 : 99;
  }, [cart.length, subtotal, discountAmount]);

  const total = Math.max(0, subtotal - discountAmount + shippingFee);

  const applyPromoCode = useCallback(
    (rawCode: string) => {
      const code = rawCode.trim().toUpperCase();
      const promo = PROMO_CODES[code];
      if (!promo) {
        return {
          ok: false,
          message: "Invalid coupon code. Try JOY2026, PARISH15, or GRACE5.",
        };
      }
      if (subtotal < promo.minOrder) {
        return {
          ok: false,
          message: `Add ₹${(promo.minOrder - subtotal).toLocaleString("en-IN")} more to apply ${promo.code}.`,
        };
      }
      const current = parseStoreJson(getClientSnapshot());
      writeStore({ ...current, appliedPromoCode: promo.code });
      showToast("Coupon Applied", promo.label, "success");
      return { ok: true, message: `${promo.code} applied! ${promo.label}` };
    },
    [subtotal, showToast]
  );

  const removePromoCode = useCallback(() => {
    const current = parseStoreJson(getClientSnapshot());
    writeStore({ ...current, appliedPromoCode: null });
  }, []);

  const cartCount = useMemo(
    () => cart.reduce((acc, item) => acc + item.quantity, 0),
    [cart]
  );

  const wishlistCount = wishlist.length;

  const value: StoreContextValue = {
    cart,
    wishlist,
    appliedPromoCode,
    isHydrated,
    isWishlistOpen,
    isAccountOpen,
    setIsWishlistOpen,
    setIsAccountOpen,
    addToCart,
    updateCartQuantity,
    removeFromCart,
    clearCart,
    toggleWishlist,
    isInWishlist,
    applyPromoCode,
    removePromoCode,
    cartCount,
    wishlistCount,
    subtotal,
    discountAmount,
    shippingFee,
    total,
    toasts,
    showToast,
    dismissToast,
    lastOrder,
    setLastOrder,
  };

  return (
    <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error("useStore must be used inside a StoreProvider");
  }
  return ctx;
}
