// import React, { useContext } from 'react'
// import './FoodDisplay.css'
// import { StoreContext } from '../store-context';

// // This component will display the food items based on the selected category
// // It will use the food_list from StoreContext to filter and display items
// const FoodDisplay = ({category}) => {
//     const { food_list } = useContext(StoreContext);
//     const filteredFoodList = category === 'All' ? food_list : food_list.filter(item => item.category === category);
//   return (
//     <div className='food-display' id='food-display'>
//         <h2>Top Dishes near you</h2>
//         <div className="food-display-list">
//             {filteredFoodList.map((item, index) => (
//                 <div key={index} className="food-item">
//                     <img src={item.image} alt={item.name} />
//                     <p>{item.name}</p>
//                     <p>${item.price}</p>
//                 </div>
//             ))}
//         </div>
//     </div>
//   )
// }

// export default FoodDisplay
import React, { useContext, useState } from 'react';
import './FoodDisplay.css';
import { StoreContext } from '../store-context';

const FoodDisplay = ({ category, search }) => {
  const { food_list } = useContext(StoreContext);

  const filteredFoodList =
    category === 'All'
      ? food_list
      : food_list.filter((item) => item.category === category);

  const searchedFoodList = search
    ? filteredFoodList.filter((item) =>
        item.name.toLowerCase().includes(search.toLowerCase())
      )
    : filteredFoodList;

  // ✅ Each item has its own count
  const [itemCounts, setItemCounts] = useState({});

  const handleIncrement = (id) => {
    setItemCounts((prev) => ({
      ...prev,
      [id]: (prev[id] || 0) + 1,
    }));
  };

  const handleDecrement = (id) => {
    setItemCounts((prev) => ({
      ...prev,
      [id]: prev[id] > 0 ? prev[id] - 1 : 0,
    }));
  };

  return (
    <div className="food-display" id="food-display">
      <h2>Top Dishes Near You</h2>
      <div className="food-display-list">
        {searchedFoodList.map((item) => {
          // ✅ Use item.id if available, otherwise use item.name
          const itemId = item.id || item.name;

          return (
            <div key={itemId} className="food-item">
              <img src={item.image} alt={item.name} />
              <p className="food-name">{item.name}</p>
              <p className="food-price">${item.price}</p>

              <div className="counter-container">
                {itemCounts[itemId] > 0 ? (
                  <div className="counter">
                    <button onClick={() => handleDecrement(itemId)}>-</button>
                    <span>{itemCounts[itemId]}</span>
                    <button onClick={() => handleIncrement(itemId)}>+</button>
                  </div>
                ) : (
                  <button
                    className="add-btn"
                    onClick={() => handleIncrement(itemId)}
                  >
                    Add
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default FoodDisplay;


