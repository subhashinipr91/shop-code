import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { useToast } from '@/hooks/use-toast';
import { getProductById, Product } from '@/data/products';

interface CartItem {
  id: string;
  product_id: string;
  quantity: number;
  product: {
    id: string;
    name: string;
    price: number;
    images: string[];
    stock: number;
  };
}

interface CartContextType {
  items: CartItem[];
  loading: boolean;
  addToCart: (productId: string, quantity?: number) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  totalItems: number;
  totalPrice: number;
}

const CART_STORAGE_KEY = 'crescent-siddha-cart';

const CartContext = createContext<CartContextType | undefined>(undefined);

interface StoredCartItem {
  product_id: string;
  quantity: number;
}

function loadCartFromStorage(): StoredCartItem[] {
  try {
    const stored = localStorage.getItem(CART_STORAGE_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch (error) {
    console.error('Error loading cart from storage:', error);
  }
  return [];
}

function saveCartToStorage(items: StoredCartItem[]) {
  try {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
  } catch (error) {
    console.error('Error saving cart to storage:', error);
  }
}

function hydrateCartItems(storedItems: StoredCartItem[]): CartItem[] {
  return storedItems
    .map((item, index) => {
      const product = getProductById(item.product_id);
      if (!product) return null;
      return {
        id: `cart-${index}-${item.product_id}`,
        product_id: item.product_id,
        quantity: item.quantity,
        product: {
          id: product.id,
          name: product.name,
          price: product.price,
          images: product.images,
          stock: product.stock,
        },
      };
    })
    .filter((item): item is CartItem => item !== null);
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    let mounted = true;
    
    try {
      const storedItems = loadCartFromStorage();
      const hydratedItems = hydrateCartItems(storedItems);
      if (mounted) {
        setItems(hydratedItems);
        setLoading(false);
      }
    } catch (error) {
      console.error('Error loading cart:', error);
      if (mounted) {
        setLoading(false);
      }
    }
    
    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    if (!loading) {
      const toStore: StoredCartItem[] = items.map(item => ({
        product_id: item.product_id,
        quantity: item.quantity,
      }));
      saveCartToStorage(toStore);
    }
  }, [items, loading]);

  const addToCart = (productId: string, quantity: number = 1) => {
    const product = getProductById(productId);
    if (!product) {
      toast({
        title: "Error",
        description: "Product not found",
        variant: "destructive",
      });
      return;
    }

    setItems(prev => {
      const existingIndex = prev.findIndex(item => item.product_id === productId);
      
      if (existingIndex >= 0) {
        const updated = [...prev];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + quantity,
        };
        return updated;
      }
      
      return [
        ...prev,
        {
          id: `cart-${Date.now()}-${productId}`,
          product_id: productId,
          quantity,
          product: {
            id: product.id,
            name: product.name,
            price: product.price,
            images: product.images,
            stock: product.stock,
          },
        },
      ];
    });

    toast({
      title: "Added to cart",
      description: "Item has been added to your cart",
    });
  };

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }

    setItems(prev =>
      prev.map(item =>
        item.product_id === productId
          ? { ...item, quantity }
          : item
      )
    );
  };

  const removeFromCart = (productId: string) => {
    setItems(prev => prev.filter(item => item.product_id !== productId));
    toast({
      title: "Removed",
      description: "Item removed from cart",
    });
  };

  const clearCart = () => {
    setItems([]);
  };

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = items.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);

  return (
    <CartContext.Provider value={{
      items,
      loading,
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
      totalItems,
      totalPrice,
    }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
