import { ADD_TO_CART, REMOVE_FROM_CART } from './constants';

const initialState = [];

export const Reducer = (state = initialState, action) => {
  switch (action.type) {
    case ADD_TO_CART:
      return [...state, action.payload];
      
    case REMOVE_FROM_CART:
      return state.filter(item => item.title !== action.payload); // Corrected filtering based on title

    default:
      return state;
  }
};
