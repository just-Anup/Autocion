import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, Image, StyleSheet, Dimensions, TouchableOpacity } from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { removeFromCart } from './redux/Action';

const windowWidth = Dimensions.get('window').width;
const windowHeight = Dimensions.get('window').height;

export const AddToCart = () => {
  const cartData = useSelector((state) => state.Reducer);
  const dispatch = useDispatch();


  const calculateTotalPrice = () => {
let total =(0);
cartData.forEach((item) => {
  total =total + item.price;
});
return total;
  };

  const handleRemove = (title) => {
    dispatch(removeFromCart(title));
  };

  const renderItem = ({ item }) => {
    if (item.price === 0) {
      return null; 
    }

    return (
      <View style={styles.itemContainer}>
        <Image source={item.image} style={{ width: 90, height: 70, borderRadius: 10 }} />
        <View style={{ position: 'relative', left: 10, alignItems: 'center', gap: 30 }}>
          <Text style={styles.title}>{item.title}</Text>
          <Text>{item.price}</Text>
        </View>
        <TouchableOpacity onPress={() => handleRemove(item.title, item.price)}>
          <Text style={styles.addToCartButtonText}>Remove</Text>
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <View>
      <FlatList
        data={cartData}
        renderItem={renderItem}
        keyExtractor={(item) => item.toString()}
      />
      <TouchableOpacity style={styles.checkoutButton}>
        <Text style={styles.checkoutButtonText}>Checkout</Text>
      </TouchableOpacity>
      <Text style={styles.totalPriceText}>Total Price: {calculateTotalPrice()}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  itemContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
  },
  addToCartButtonText: {
    color: '#00B7DE',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  title: {
    fontSize: 16,
    fontFamily: 'serif',
  },
  checkoutButton: {
    backgroundColor: '#00B7DE',
    padding: 10,
    borderRadius: 5,
    margin: 10,
    alignItems: 'center',
  },
  checkoutButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
  totalPriceText: {
    textAlign: 'center',
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 10,
  },
});
