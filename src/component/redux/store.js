import {configureStore} from '@reduxjs/toolkit';
import rootReducer from './rootReducer';
import { addToCart } from './Action';

const store = configureStore({
    reducer: rootReducer,
    cart:addToCart,
});

export default store;