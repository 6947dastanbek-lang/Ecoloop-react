import { useState } from "react";
import { CartItem } from "../../lib/types/search";
import { useGlobals } from "./useGlobals";
import { MemberType } from "../../lib/enums/member.enum";
import { Messages, unitRules } from "../../lib/config";
import { sweetErrorHandling } from "../../lib/sweetAlert";

// ECOLOOP: savatdagi qator = mahsulot + tanlangan to'plam
const isSame = (a: CartItem, b: CartItem) =>
  a._id === b._id && (a.option ?? "") === (b.option ?? "");

// (DEFINE)] Savatchaning barcha biznes mantig'ini boshqaruvchi useBasket custom hook
const useBasket = () => {
  const cartJson: string | null = localStorage.getItem("cartData");
  const currentCart = cartJson ? JSON.parse(cartJson) : [];
  const [cartItems, setCartItems] = useState<CartItem[]>(currentCart);

  const { authMember } = useGlobals();

  const onAdd = (input: CartItem) => {
    // ECOLOOP: store (admin) savatga qo'sha olmaydi — buyurtmani faqat userlar beradi
    if (authMember?.memberType === MemberType.STORE) {
      sweetErrorHandling(new Error(Messages.error6)).then();
      return;
    }
    // ECOLOOP: bir mahsulotning har xil to'plami alohida qator bo'ladi; miqdor input.quantity qadar qo'shiladi
    const exist: any = cartItems.find((item: CartItem) => isSame(item, input));

    if (exist) {
      const cartUpdate = cartItems.map((item: CartItem) =>
        isSame(item, input)
          ? { ...exist, quantity: exist.quantity + input.quantity }
          : item,
      );
      setCartItems(cartUpdate);
      localStorage.setItem("cartData", JSON.stringify(cartUpdate));
    } else {
      const cartUpdate = [...cartItems, { ...input }];
      setCartItems(cartUpdate);
      localStorage.setItem("cartData", JSON.stringify(cartUpdate));
    }
  };

  const onRemove = (input: CartItem) => {
    const exist: any = cartItems.find((item: CartItem) => isSame(item, input));
    const { min, step } = unitRules(exist.unit, exist.min);

    if (exist.quantity - step < min) {
      const cartUpdate = cartItems.filter(
        (item: CartItem) => !isSame(item, input),
      );
      setCartItems(cartUpdate);
      localStorage.setItem("cartData", JSON.stringify(cartUpdate));
    } else {
      const cartUpdate = cartItems.map((item: CartItem) =>
        isSame(item, input) ? { ...exist, quantity: exist.quantity - step } : item,
      );
      setCartItems(cartUpdate);
      localStorage.setItem("cartData", JSON.stringify(cartUpdate));
    }
  };

  const onDelete = (input: CartItem) => {
    const cartUpdate = cartItems.filter(
      (item: CartItem) => !isSame(item, input),
    );
    setCartItems(cartUpdate);
    localStorage.setItem("cartData", JSON.stringify(cartUpdate));
  };

  const onDeleteAll = () => {
    setCartItems([]);
    localStorage.removeItem("cartData");
  };

  return {
    cartItems,
    onAdd,
    onRemove,
    onDelete,
    onDeleteAll,
  };
};

export default useBasket;
