"use client";

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";

export interface ProductImage {
  url: string;
  title?: string;
  alt?: string;
}

export interface ProductDimensions {
  size?: string;
  length?: string;
  thickness?: string;
}

export interface ProductItem {
  id: string;
  title: string;
  image?: ProductImage;
  dimensions?: ProductDimensions;
  quantity: number;
  brand?: string; // Selected brand (e.g., "Tata Steel", "JSW")

  /** 🔑 Calculated weights */
  singlePieceWeight?: number | null;
  totalWeight?: number | null;

  /** Generic map for all selected specifications (Grade, Finish, etc) */
  specs?: Record<string, string | undefined>;

  /** Additional metadata (Stock #, Part ID, etc) */
  meta?: {
    stockNumber?: string;
    partId?: string;
    [key: string]: unknown;
  };
}

interface ProductContextValue {
  products: ProductItem[];

  getAll: () => ProductItem[];
  getById: (id: string) => ProductItem | undefined;

  addProduct: (product: ProductItem) => void;
  updateProduct: (id: string, updates: Partial<ProductItem>) => void;
  removeProduct: (id: string) => void;
  clearAll: () => void;
}

const ProductContext = createContext<ProductContextValue | undefined>(
  undefined,
);

const LOCAL_STORAGE_VALUE = "product-list";

// ---------- Provider ----------
export const ProductProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const [products, setProducts] = useState<ProductItem[]>([]);
  const [isInitialized, setIsInitialized] = useState(false);

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(LOCAL_STORAGE_VALUE);
      if (stored) {
        const parsed = JSON.parse(stored) as Partial<ProductItem>[];
        const mapped = parsed.map((p) => ({
          id: p.id!,
          title: p.title!,
          image: p.image,
          dimensions: p.dimensions,
          quantity: p.quantity ?? 1,
          brand: p.brand,
          singlePieceWeight: p.singlePieceWeight,
          totalWeight: p.totalWeight,
          specs: p.specs || {},
          meta: p.meta || {},
        }));
        setProducts(mapped);
      }
    } catch (err) {
      console.error("Failed to load products from localStorage", err);
    } finally {
      setIsInitialized(true);
    }
  }, []);

  // Listen for changes in other tabs
  useEffect(() => {
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === LOCAL_STORAGE_VALUE && e.newValue) {
        try {
          const parsed = JSON.parse(e.newValue) as ProductItem[];
          setProducts(parsed);
        } catch (err) {
          console.error("Failed to sync products from storage event", err);
        }
      } else if (e.key === LOCAL_STORAGE_VALUE && !e.newValue) {
        setProducts([]);
      }
    };

    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, []);

  // Save to localStorage whenever products change (only after initialization)
  useEffect(() => {
    if (!isInitialized) return;
    try {
      localStorage.setItem(LOCAL_STORAGE_VALUE, JSON.stringify(products));
    } catch (err) {
      console.error("Failed to save products to localStorage", err);
    }
  }, [products, isInitialized]);

  // ---- CRUD functions ----
  const addProduct = (product: ProductItem) => {
    setProducts((prev) => {
      const exists = prev.find((p) => p.id === product.id);
      if (exists) {
        // If already exists, just update fields (including quantity)
        return prev.map((p) =>
          p.id === product.id ? { ...p, ...product } : p,
        );
      }
      return [...prev, product];
    });
  };

  const updateProduct = (id: string, updates: Partial<ProductItem>) => {
    setProducts((prev) =>
      prev.map((p) => {
        if (p.id === id) {
          const updated = { ...p, ...updates };
          // If quantity changed, recalculate total weight if possible
          if (
            updates.quantity !== undefined &&
            updated.singlePieceWeight != null
          ) {
            updated.totalWeight = updated.quantity * updated.singlePieceWeight;
          }
          return updated;
        }
        return p;
      }),
    );
  };

  const removeProduct = (id: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
  };

  const clearAll = () => {
    setProducts([]);
    localStorage.removeItem(LOCAL_STORAGE_VALUE);
  };

  const getAll = () => products;
  const getById = (id: string) => products.find((p) => p.id === id);

  const value: ProductContextValue = {
    products,
    getAll,
    getById,
    addProduct,
    updateProduct,
    removeProduct,
    clearAll,
  };

  return (
    <ProductContext.Provider value={value}>{children}</ProductContext.Provider>
  );
};

export function useProductContext(): ProductContextValue {
  const ctx = useContext(ProductContext);
  if (!ctx) {
    throw new Error("useProductContext must be used within a ProductProvider");
  }
  return ctx;
}
