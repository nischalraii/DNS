import React, { useEffect, useState } from "react";
import { AiOutlineDelete } from "react-icons/ai";
import { useDebouncedCallback } from "use-debounce";

const CartComp = ({ cartItem, removeFromCart, updateCartItemQuantity }) => {
  const [quantity, setQuantity] = useState(cartItem.quantity);

  useEffect(()=>{
    setQuantity(cartItem.quantity);
  },[cartItem])

  if (!cartItem) {
    return null;
  }

  // Debounced function for updating cart item quantity
  const debouncedUpdateCartItemQuantity = useDebouncedCallback((key, newQuantity) => {
    if(newQuantity===cartItem.quantity){
      return
    }
    updateCartItemQuantity(key, newQuantity);
  }, 500); // 500ms debounce time

  // Event handlers for incrementing and decrementing quantity
  const handleDecrement = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  };  

  const handleIncrement = () => {
    setQuantity(quantity + 1);
  };

  // Update the cart quantity with a debounce effect
  useEffect(() => {    
    debouncedUpdateCartItemQuantity(cartItem.key, quantity);
  }, [quantity]);

  return (
    <div>
      <div className="flex gap-6 w-full items-center border-b pb-8 relative">
        <div>
          <img
            src={cartItem?.images ? `/images/${cartItem.images[0]}` : "/placeholder/no-image.png"}
            alt={cartItem?.name}
            className="size-36 object-cover"
          />
        </div>
        <div className="w-full">
          <h2 className="line-clamp-1 mb-2">{cartItem?.name}</h2>

          <div className="flex justify-between items-center">
            <div>
              <div className="leading-7">
                <p className="font-semibold text-lg">Rs. {cartItem?.price}</p>
                <p className="font-medium">Color: {cartItem?.color}</p>
                <p className="font-medium">Size: {cartItem?.size}</p>
              </div>
            </div>

            <div>
              <div className="border border-gray-300 flex gap-3 p-2 px-3 items-center rounded">
                <button onClick={handleDecrement} disabled={quantity === 1}>
                  -
                </button>
                <p className="w-5 text-center">{quantity}</p>
                <button onClick={handleIncrement}>+</button>
              </div>
            </div>

            <div className="hidden md:block">
              <p>Rs. {cartItem?.total_price}</p>
            </div>

            <div className="hidden md:block">
              <button
                onClick={() => removeFromCart(cartItem?.key)}
                className="text-xl"
              >
                <AiOutlineDelete />
              </button>
            </div>

            <div className="md:hidden absolute bottom-4 right-3">
              <button
                onClick={() => removeFromCart(cartItem?.key)}
                className="text-xl"
              >
                <AiOutlineDelete />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartComp;
