import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { addToCart, updateQuantity } from 'base_app/CartSlice';
import './FoodList.css';

export default function FoodList() {
  const items = useSelector(state => state.inventory.food);
  const cartItems = useSelector(state => state.cart.food);
  const dispatch = useDispatch();

  const getItemQuantity = (itemId) => {
    const cartItem = cartItems.find(item => item.id === itemId);
    return cartItem ? cartItem.quantity : 0;
  };

  const handleAddToCart = (item) => {
    dispatch(addToCart({
      category: 'food',
      item: { ...item, quantity: 1 }
    }));
  };

  const handleQuantityChange = (item, change) => {
    const currentQuantity = getItemQuantity(item.id);
    const newQuantity = currentQuantity + change;

    dispatch(updateQuantity({
      category: 'food',
      id: item.id,
      quantity: newQuantity < 0 ? 0 : newQuantity
    }));
  };

  return (
    <div className="food-list-container">
      <h2 className="menu-title">🍴 Our Exclusive Menu</h2>
      <div className="food-card-grid">
        {items.map(food => {
          const quantity = getItemQuantity(food.id);

          return (
            <div key={food.id} className="food-card">
              <div className="food-img">{food.image}</div>
              <div className="food-details">
                <h3 className="food-name">{food.name}</h3>
                <p className="food-desc">{food.description}</p>
                <div className="food-price">${food.price.toFixed(2)}</div>
              </div>
              <div className="food-actions">
                {quantity > 0 ? (
                  <div className="quantity-controller">
                    <button onClick={() => handleQuantityChange(food, -1)}>-</button>
                    <span>{quantity}</span>
                    <button onClick={() => handleQuantityChange(food, 1)}>+</button>
                  </div>
                ) : (
                  <button className="add-btn" onClick={() => handleAddToCart(food)}>
                    Add to Cart
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
