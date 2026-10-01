import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { toast } from "react-hot-toast";

interface CartItem {
  item: ProductType;
  quantity: number;
  color?: string;
  size?: string;
}

interface Cart {
  cartItems: CartItem[];
  addItem: (item: CartItem) => void;
  removeItem: (idToRemove: string) => void;
  increaseQuantity: (idToIncrease: string) => void;
  decreaseQuantity: (idToDecrease: string) => void;
  cleanCart: () => void;
}

//hook cart
const useCart = create(
  persist<Cart>(
    (set, get) => ({
      cartItems: [],
      addItem: (addedCartItem: CartItem) => {
        const { item, quantity, color, size } = addedCartItem;
        const itemsStorage = get().cartItems;

        // validacion: verificar si el producto existe en el almacenamiento
        const isExisting = itemsStorage.find(
          (cartItem) => cartItem.item._id === item._id
        );
        if(isExisting) {
          return toast("Item already in cart");
        }

        set({ cartItems: [...itemsStorage, { item, quantity, color, size }] })
        toast.success("Item added to cart", { icon: "cart" });
      },
      removeItem: (idToRemove: string) => {
        // el cartItem recibido no es añadido en la nueva lista
        // y el storage es actualizado con la lista resultante (remaningCartItems)
        const remaningCartItems = get().cartItems.filter((cartItem) => cartItem.item._id !== idToRemove)
        set({ cartItems: remaningCartItems });
        toast.success("Item removed to cart")
      },
      increaseQuantity: (idToIncrease: string) => {
        const newCartItems = get().cartItems.map((cartItem) =>
          cartItem.item._id === idToIncrease
          ? { ...cartItem, quantity: cartItem.quantity + 1 } 
          : cartItem
        );
        set({ cartItems: newCartItems })
        toast.success("Item quantity increased")
      },
      decreaseQuantity: (idToDecrease: string) => {
        const newCartItems = get().cartItems.map((cartItem) =>
          cartItem.item._id === idToDecrease
          ? { ...cartItem, quantity: cartItem.quantity - 1 } 
          : cartItem
        );
        set({ cartItems: newCartItems })
        toast.success("Item quantity decreased")
      },
      cleanCart: () => set({ cartItems: [] }),
    }),
    {
      name: "cart-storage",
      storage: createJSONStorage(() => localStorage),
    }
  )
);

export { useCart };
