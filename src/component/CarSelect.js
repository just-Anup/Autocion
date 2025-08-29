import React, { useState } from "react"
import { StyleSheet,Text, Image, View,TextInput,FlatList ,ScrollView } from "react-native"
import { TouchableOpacity } from "react-native-gesture-handler"
import { useNavigation } from '@react-navigation/native';

export const CarSelect =() =>{
  const navigation = useNavigation();
  const[searchText, setSearchText]=useState("");

const cars =[
{ id:1, name:"maruti suzuki", image:require('./../../assets/car logo/marutisuzuki.jpg')},
{ id:2, name:"hundai", image:require('./../../assets/car logo/hundai.jpg')},
{ id:3, name:"honda", image:require('./../../assets/car logo/honda.png')},
{ id:4, name:"Tata", image:require('./../../assets/car logo/tata.png')},
{id:5, name:"volkswagen", image:require('./../../assets/car logo/volkswagen.png')},
{id:6, name:"mahindra", image:require('./../../assets/car logo/mahindra.jpg')},
{id:7, name:"isuzu", image:require('./../../assets/car logo/Isuzu.png')},
{id:8, name:"datsun", image:require('./../../assets/car logo/Datsun.png')},
{id:9, name:"mg", image:require('./../../assets/car logo/MG.png')},
{id:10, name:"rolls royce, anub,bipothung", image:require('./../../assets/car logo/rolls royce.jpg')},
{id:10, name:"mini", image:require('./../../assets/car logo/mini.png')},
{id:11, name:"aston martin", image:require('./../../assets/car logo/Aston-Martin.jpg')},
{id:12, name:"Jaguar", image:require('./../../assets/car logo/jaguar.png')},
{id:13, name:"Force-Motors", image:require('./../../assets/car logo/Force_Motors.png')},
{id:14, name:"Hummer", image:require('./../../assets/car logo/hummer.jpg')},
{id:15, name:"Jeep", image:require('./../../assets/car logo/jeep.png')},
{id:16, name:"Ford", image:require('./../../assets/car logo/ford.jpg')},
{id:17, name:"mg", image:require('./../../assets/car logo/dc_design.jpg')},
{id:18, name:"mmg", image:require('./../../assets/car logo/Audi.png')},
{id:19, name:"Byd", image:require('./../../assets/car logo/BYD.png')},
{id:21, name:"toyota", image:require('./../../assets/car logo/toyota.jpeg')},
{id:22, name:"BMW", image:require('./../../assets/car logo/BMW.png')},
{id:23, name:"citroen", image:require('./../../assets/car logo/Citroen.jpg')},
{id:24, name:"Chevrolet", image:require('./../../assets/car logo/Chevrolet.png')},
{id:25, name:"Hindustan-Motors", image:require('./../../assets/car logo/Hindustan-Motors.jpg')},
{id:26, name:"mercedes", image:require('./../../assets/car logo/Mercedes.png')},
{id:27, name:"Mitsubishi", image:require('./../../assets/car logo/Mitsubishi.png')},
{id:28, name:"Nissan", image:require('./../../assets/car logo/Nissan.png')},
{id:29, name:"volvo", image:require('./../../assets/car logo/volvo.png')},
{id:30, name:"PROTON", image:require('./../../assets/car logo/PROTON.png')},
{id:31, name:"Porsche", image:require('./../../assets/car logo/Porsche.png')},
{id:32, name:"opel", image:require('./../../assets/car logo/opel.png')},
{id:33, name:"Premier", image:require('./../../assets/car logo/Premier.jpg')},
{id:34, name:"Skoda", image:require('./../../assets/car logo/Skoda.png')},
{id:35, name:"daewoo", image:require('./../../assets/car logo/daewoo.png')},
{id:36, name:"renault", image:require('./../../assets/car logo/renault.jpg')},
{id:37, name:"SsangYong", image:require('./../../assets/car logo/SsangYong.png')},
]

const filteredCars = cars.filter(car =>
  car.name.toLowerCase().includes(searchText.toLowerCase())
);

const renderCarItem = ({ item }) => (
  <TouchableOpacity onPress={() => handleCarPress(item)}>
    <Image
      source={item.image}
      style={Styles.image}
    />
  </TouchableOpacity>
);

const handleCarPress = (car) => {
  navigation.navigate('Home', { address, car });
};


  return (
    <View style={Styles.container}>
    <TextInput
      style={Styles.searchBar}
      placeholder="Search cars"
      onChangeText={(text) => setSearchText(text)}
      value={searchText}
      />
    <FlatList
      data={filteredCars}
      renderItem={renderCarItem}
      keyExtractor={(item) => item.id.toString()}
      numColumns={3} 
      contentContainerStyle={Styles.flatListContainer}
      />

  </View>
);
  }

const Styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  searchBar: {
    height: 40,
    borderColor: 'gray',
    borderWidth: 1,
    margin: 15,
    paddingHorizontal: 10,
    borderRadius: 5,
  },
  flatListContainer: {
    flexWrap: 'wrap',
   gap:30,
    justifyContent:'center',    
},

  image: {
    width: 80,
     height: 80,
    resizeMode: 'contain',
    marginHorizontal: 30,
   
  },
})