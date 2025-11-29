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
  quantity: number; // 🔥 NEW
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

  // Load from localStorage on first render
  useEffect(() => {
    try {
      const stored = localStorage.getItem(LOCAL_STORAGE_VALUE);
      if (stored) {
        const parsed = JSON.parse(stored) as Partial<ProductItem>[];
        // 🔥 ensure quantity exists (for older saved data)
        const withQty: ProductItem[] = parsed.map((p) => ({
          id: p.id!,
          title: p.title!,
          image: p.image,
          dimensions: p.dimensions,
          quantity: p.quantity ?? 1,
        }));
        setProducts(withQty);
      }
    } catch (err) {
      console.error("Failed to load products from localStorage", err);
    }
  }, []);

  // Save to localStorage whenever products change
  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_STORAGE_VALUE, JSON.stringify(products));
    } catch (err) {
      console.error("Failed to save products to localStorage", err);
    }
  }, [products]);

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
      prev.map((p) => (p.id === id ? { ...p, ...updates } : p)),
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
