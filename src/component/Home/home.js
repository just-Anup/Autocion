import { useRef, useEffect, useState } from 'react';
import React from 'react';
import { StyleSheet, View, Image, Text, Dimensions, TextInput, TouchableOpacity } from 'react-native';
import { FlatList } from 'react-native-gesture-handler';
import Main from './Main';
import { useNavigation } from '@react-navigation/native';

const windowWidth = Dimensions.get('window').width;
const windowHeight = Dimensions.get('window').height;

export const Home = ({ route }) => {
  const FlatListRef = useRef();

  const [activeIndex, setActiveIndex] = useState(0);
  const [filteredServices, setFilteredServices] = useState(Service);
  const [searchText, setSearchText] = useState('');

  useEffect(() => {
    // Filter services based on search text
    const filtered = Service.filter(item =>
      item.name.toLowerCase().includes(searchText.toLowerCase())
    );
    setFilteredServices(filtered);
  }, [searchText]);

  useEffect(() => {
    let interval = setInterval(() => {
      if (activeIndex === imageSlider.length - 1) {
        FlatListRef.current?.scrollToIndex({ index: 0, animated: true });
      } else {
        FlatListRef.current?.scrollToIndex({ index: activeIndex + 1, animated: true });
      }
    }, 2000);
    return () => clearInterval(interval);
  });

  const getItemLayout = (data, index) => ({
    length: windowWidth,
    offset: windowWidth * index,
    index: index
  });

  const imageSlider = [
    { id: '1', image: require('../../../assets/login page/design1.jpg') },
    { id: '2', image: require('../../../assets/login page/design2.jpg') },
    { id: '3', image: require('../../../assets/login page/design3.jpg') },
  ];

  const Service = [
    { id: '1', name: 'periodic services', image: require('../../../assets/icon/periodic services.png') },
    { id: '2', name: 'mechanical services', image: require('../../../assets/icon/mechanical services.png') },
    { id: '3', name: 'AC Service & Repair', image: require('../../../assets/icon/AC services.png') },
    { id: '4', name: 'Denting & Painting', image: require('../../../assets/icon/cleaning.png') },
    { id: '5', name: 'Cleaning & Detailing', image: require('../../../assets/icon/dental.png') },
    { id: '6', name: 'Clutch  & Fitment', image: require('../../../assets/icon/repairing.png') },
    { id: '7', name: 'Battery', image: require('../../../assets/icon/battary.png') },
    { id: '8', name: 'Tyer &  Wheel Care', image: require('../../../assets/icon/tyer.png') },
  ];

  const renderItem1 = ({ item }) => (
    <Image source={item.image} style={styles.image} />
  );

  const navigation = useNavigation(); // Access navigation object

  const handleServicePress = (item) => {
    navigation.navigate(item.name); // Navigate to the screen based on the item's name
  };

  const renderItem2 = ({ item }) => (
    <TouchableOpacity style={styles.itemContainer} onPress={() => handleServicePress(item)}>
      <Image source={item.image} style={styles.Image} />
      <Text style={styles.itemText}>{item.name}</Text>
    </TouchableOpacity>
  );

  const handleScroll = (event) => {
    const scrollposition = event.nativeEvent.contentOffset.x;
    const index = scrollposition / windowWidth;
    setActiveIndex(index);
  };

  const renderDotIndicator = () => {
    return imageSlider.map((dot, index) => (
      <View key={index} style={[styles.dot, { backgroundColor: activeIndex === index ? 'black' : 'gray' }]} />
    ));
  };

  return (
    <View style={styles.container}>
      <View style={styles.toppart}>
        <Image source={require('../../../assets/login page/location.png')} style={styles.image2} />
        <Text style={styles.text}>Full Nagarjan Dimapur</Text>
      </View>
      <Image source={require('../../../assets/login page/image1.png')} style={styles.image1} />

      <View style={styles.searchBar}>
        <TextInput
          placeholder="Search services"
          placeholderTextColor="gray"
          onChangeText={setSearchText}
          value={searchText}
          style={styles.searchInput}
        />
      
      </View>
    
      <FlatList
        data={imageSlider}
        ref={FlatListRef}
        getItemLayout={getItemLayout}
        renderItem={renderItem1}
        keyExtractor={(item) => item.id}
          horizontal={true}
          pagingEnabled={true}
          onScroll={handleScroll}
        />
        <View style={styles.dotContainer}>
          {renderDotIndicator()}
        </View>
        <Text style={styles.categoryText}> Periodic Services</Text>
        <FlatList
          data={filteredServices}
          renderItem={renderItem2}
          keyExtractor={(item) => item.id.toString()}
          numColumns={4}
          contentContainerStyle={styles.flatListContainer}
        />
       
        <View style={styles.Main}>
          <View style={styles.linestyle}></View>
          <Main />
        </View>
      </View>
    );
  };
  
  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: "#fff",
    },
    searchBar: {
      height: windowHeight * 0.05,
      width: windowWidth * 0.9,
      position: "absolute",
      top: windowHeight * 0.12,
      left: windowWidth * 0.05,
      borderColor: 'gray',
      borderWidth: 1,
      borderRadius: 10,
      marginTop: windowHeight * 0.01,
      paddingLeft: windowWidth * 0.03,
    },
    itemContainer: {
      borderWidth: 1,
      borderColor: 'black',
      width: windowWidth * 0.225,
      alignItems: 'center',
      borderRadius: 20,
      marginTop: windowHeight * 0.03,
      marginHorizontal: windowWidth * 0.013,
    },
    itemText: {
      fontSize: windowWidth * 0.033,
      fontWeight: 'bold',
      textAlign: 'center',
      marginTop: windowHeight * 0.01,
    },
    image: {
      width: windowWidth,
      height: windowHeight * 0.2,
      resizeMode: 'contain',
      marginTop: windowHeight * 0.22,
    },
    Image: {
      width: windowWidth * 0.19,
      height: windowWidth * 0.2,
      borderRadius: 100,
      resizeMode: 'contain',
      marginTop: windowHeight * 0.012,
      marginHorizontal: windowWidth * 0.0,
    },
    toppart: {
      flexDirection: 'row',
      position: 'absolute',
      top: 40,
      marginLeft: 10,
    },
    image1: {
      position: 'absolute',
      top: -45,
      left: '70%',
      width: 100,
      height: 200,
      resizeMode: 'contain',
    },
    image2: {
      width: 30,
      height: 30,
      resizeMode: 'contain',
    },
    text: {
      fontSize: 15,
      fontWeight: 'bold',
      marginHorizontal: 10,
      marginTop:windowHeight * 0.003,
    },
    dotContainer: {
      flexDirection: 'row',
      justifyContent: 'center',
      marginTop: 20,
    },
    dot: {
      height: 10,
      width: 10,
      marginHorizontal: 3,
      borderRadius: 5,
    },
    categoryText: {
      marginTop: 10,
      fontWeight: 'bold',
      fontSize: 20,
      color: 'black',
      marginLeft: 10,
    },
    flatListContainer: {
      flexWrap: 'wrap',
      gap: 3,
      justifyContent: 'space-around',
    },
    Main: {
      fontSize: 12,
    },
    linestyle: {
      borderWidth: 1,
      borderColor: 'gray',
      marginBottom: 1,
    },
    searchInput:{
      textAlign: 'center',
      marginTop: windowHeight * 0.004,

    }
  });
  
  export default Home;