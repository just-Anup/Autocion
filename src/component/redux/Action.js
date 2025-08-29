import {ADD_TO_CART} from './constants'
import {REMOVE_FROM_CART} from './constants'
export function addToCart(item) {
    return {
        type: ADD_TO_CART,
        payload: item
    } 
}
 
export function removeFromCart(title) {
    return {
        type: REMOVE_FROM_CART,
        payload: title
    }
}
