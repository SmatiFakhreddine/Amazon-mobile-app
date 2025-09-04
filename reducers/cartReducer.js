export default function cartReducer(state = [], action) {

  switch (action.type) {
    case "cart/add":

      let found = state.find((item) => item.id == action.payload.id);

      if (found) {
        console.log("Found!");
        return state.map((item) =>
          item.id === action.payload.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      } else {
        console.log("Not Found");
        const newItem = { ...action.payload, quantity: 1}
        return [...state, newItem];
      }

    case "cart/remove":
   
        return state.map((item) => 
          item.id === action.payload.id && item.quantity > 0 ? { ...item, quantity: item.quantity - 1 } : item
        );
        
    default:
      return state;
  }
}
