import React, { useEffect, useRef, useState } from 'react';
import { View, TouchableOpacity, Text, Image, Dimensions,ToastAndroid, FlatList, StyleSheet } from 'react-native';
import { ScrollView } from 'react-native-gesture-handler';
import { useDispatch,useSelector } from 'react-redux';
import { addToCart } from '../redux/Action';


const windowWidth = Dimensions.get('window').width;
const windowHeight = Dimensions.get('window').height;

const item = [
  {
    id: '1',
    title: 'Basic Services',
    image: require('../../../assets/Parts/periodicServices/basic service.jpg'),
    frequency: 'Every 5000 Km/ 3 Months',
    duration: 'Takes 4 Hour',
    warranty: '1 Month Warranty',
    servicesIncluded: 'Includes 9 Services',
    price: ' 3000',
    discountedPrice: '₹ 2200',
    discount: '40% OFF'
  },
  {
    id: '2',
    title: 'Standard Services',
    image: require('../../../assets/Parts/periodicServices/standard services.jpg'),
    frequency: 'Every 10000 Km/ 6 Months',
    duration: 'Takes 6 Hour',
    warranty: '1 Month Warranty',
    servicesIncluded: 'Includes 15 Services',
    price: '₹ 4000',
    discountedPrice: '₹ 3200',
    discount: '30% OFF'
  },
  {
    id: '3',
    title: 'Comprehensive Services',
    image: require('../../../assets/Parts/periodicServices/comprehensive services.jpeg'),
    frequency: 'Every 20000 Km/ 1 Year',
    duration: 'Takes 8 Hour',
    warranty: '1 Month Warranty',
    servicesIncluded: 'Includes 20 Services',
    price: '₹ 3000',
    discountedPrice: '₹ 2000',
    discount: '40% OFF'
  },
];



const dataBreakMaintanence = [
  {
    id: '1',
    title: 'Front Break pads',
    image: require('../../../assets/Parts/periodicServices/Front Break pads.jpg'),
    frequency: '', // Frequency not mentioned in the provided code
    duration: 'Takes 3 Hour',
    warranty: '1 Month Warranty',
    servicesIncluded: 'For Both Front Wheel',
    price: '₹ 3000',
    discountedPrice: '₹ 1500',
    discount: '20% OFF'
  },
  {
    id: '2',
    title: 'Rear Break Shoes',
    image: require('../../../assets/Parts/periodicServices/Rear Break Shoes.jpg'),
    frequency: '', // Frequency not mentioned in the provided code
    duration: 'Takes 3 Hour',
    warranty: '1 Month Warranty',
    servicesIncluded: 'For Both Rear Wheel',
    price: '₹ 2200',
    discountedPrice: '₹ 1800',
    discount: '20% OFF'
  },
  {
    id: '3',
    title: 'Caliper Pin Replacement',
    image: require('../../../assets/Parts/periodicServices/caliper pin.jpg'),
    frequency: '', // Frequency not mentioned in the provided code
    duration: 'Takes 6 Hour',
    warranty: '1 Month Warranty',
    servicesIncluded: 'Prevent Break Failure',
    price: '₹ 400',
    discountedPrice: '₹ 300',
    discount: '20% OFF'
  },
  {
    id: '4',
    title: 'Disc Turning',
    image: require('../../../assets/Parts/periodicServices/disc turning.jpg'),
    frequency: '', // Frequency not mentioned in the provided code
    duration: 'Takes 4 Hour',
    warranty: '1 Month Warranty',
    servicesIncluded: 'For Both Front Wheel',
    price: '₹ 3000',
    discountedPrice: '₹ 2000',
    discount: '40% OFF'
  },
  {
    id: '5',
    title: 'HandBreak Wire Replacement',
    image: require('../../../assets/Parts/periodicServices/handbreak wire.jpg'),
    frequency: '', // Frequency not mentioned in the provided code
    duration: 'Takes 4 Hour',
    warranty: '1 Month Warranty',
    servicesIncluded: 'All Wire Replacement',
    price: '₹ 1000',
    discountedPrice: '₹ 900',
    discount: '10% OFF'
  },
  {
    id: '6',
    title: 'Break Drum Turning',
    image: require('../../../assets/Parts/periodicServices/break drum.jpg'),
    frequency: '', // Frequency not mentioned in the provided code
    duration: 'Takes 4 Hour',
    warranty: '1 Month Warranty',
    servicesIncluded: 'For Both Rear Wheel',
    price: '₹ 1100',
    discountedPrice: '₹ 900',
    discount: '20% OFF'
  },
  {
    id: '7',
    title: 'Front Break Disc',
    image: require('../../../assets/Parts/periodicServices/front break disc.jpg'),
    frequency: '', // Frequency not mentioned in the provided code
    duration: 'Takes 1 Hour',
    warranty: '1 Year Warranty',
    servicesIncluded: 'Includes 9 Services',
    price: '₹ 3000',
    discountedPrice: '₹ 2000',
    discount: '40% OFF'
  },
  {
    id: '8',
    title: 'Wheel Cylinder Replacement',
    image: require('../../../assets/Parts/periodicServices/wheel cylinder.jpg'),
    frequency: '', // Frequency not mentioned in the provided code
    duration: 'Takes 6 Hour',
    warranty: '1 Month Warranty',
    servicesIncluded: 'Prevent Break Failure',
    price: '₹ 3000',
    discountedPrice: '₹ 2000',
    discount: '40% OFF'
  }
];

export const Periodic = () => {
  const scrollRef = useRef(null);
  const [currentSection, setCurrentSection] = useState('schedule');

  const scrollToSchedule = () => {
    if (scrollRef.current) {
      const y = 0;
      scrollRef.current.scrollTo({ y, animated: true });
      setCurrentSection('schedule');
    }
  };

  const scrollToBreakMaintenance = () => {
    if (scrollRef.current) {
      const y = windowHeight * 1.2;
      scrollRef.current.scrollTo({ y, animated: true });
      setCurrentSection('maintenance');
    }
  };
  const handleScroll = (event) => {
    const { y } = event.nativeEvent.contentOffset;
    if (y < windowHeight * 1.19) {
      setCurrentSection('schedule');
    } else {
      setCurrentSection('maintenance');
    }
  };

const dispatch = useDispatch();
const handleAddToCart = (item) => {
  dispatch(addToCart(item, item.price));
  ToastAndroid.show('Item added to cart', ToastAndroid.SHORT);
};

  const renderItem = ({ item }) => (
    <View style={styles.baiscService}>
      <Text style={[styles.serviceText, { fontSize: 16, fontWeight: 'bold' }]}>{item.title}</Text>
      <Image source={item.image} style={[styles.Image, styles.imageWithBorderRadius]} />
      <Text style={styles.serviceDetail}>{item.frequency}</Text>
      <Text style={styles.serviceDetail}>{item.duration}</Text>

      <Text style={styles.serviceDetail}>{item.warranty}</Text>
      <Text style={styles.serviceDetail}>{item.servicesIncluded}</Text>
      <View style={styles.priceContainer}>
        <Text style={[styles.price,styles.serviceDetail,{marginHorizontal:3}]}>{item.price}</Text>
        <Text style={[styles.discountedPrice,styles.serviceDetail,{marginHorizontal:3}]}>{item.discountedPrice}</Text>
        <Text style={[styles.discount,styles.serviceDetail,{marginHorizontal:3}]}>{item.discount}</Text>
      </View>
  
       
      <TouchableOpacity onPress={() => handleAddToCart(item)} style={styles.addToCartButton}>
      <Text style={styles.addToCartButtonText}>Add</Text>
    </TouchableOpacity>
     
    </View>
  );


  
    return (
        <View style={styles.container}>
      <View style={{ flexDirection: 'row', marginHorizontal: windowWidth * 0.05 }}>
      <TouchableOpacity
  style={[styles.button, currentSection === 'schedule' ? styles.activeButton : null]}
  onPress={scrollToSchedule}>
  <Text style={styles.buttonText}>Schedule Packages</Text>
</TouchableOpacity>

<TouchableOpacity
  style={[styles.button, currentSection === 'maintenance' ? styles.activeButton : null]}
  onPress={scrollToBreakMaintenance}>
  <Text style={styles.buttonText}>Break Maintenance</Text>
</TouchableOpacity>
      </View>

      <ScrollView ref={scrollRef} onScroll={handleScroll} scrollEventThrottle={16} >

<View style={styles.imageContainer}>
  <Image
    source={require('../../../assets/Parts/periodicServices/carimage1.png')}
    style={{ height: windowHeight * 0.17, width: windowWidth * 0.5, resizeMode: 'contain' }}
  />

  <View style={styles.container2}>
    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
      <Text style={{ fontSize: windowWidth * 0.025, marginRight: windowWidth * 0.02, fontWeight: 'bold' }}>ENGINE OIL</Text>
      <Image
        source={require('../../../assets/Parts/periodicServices/engineoil.png')}
        style={{ height: windowHeight * 0.04, width: windowHeight * 0.03, resizeMode: 'contain', marginRight: windowWidth * 0.03 }}
      />
    </View>

    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
      <Text style={{ fontSize: windowWidth * 0.025, marginRight: windowWidth * 0.02, fontWeight: 'bold' }}>Battary WATER </Text>
      <Image
        source={require('../../../assets/Parts/periodicServices/battary.png')}
        style={{ height: windowHeight * 0.04, width: windowHeight * 0.03, resizeMode: 'contain', marginRight: windowWidth * 0.03 }}
      />
    </View>

    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
      <Text style={{ fontSize: windowWidth * 0.025, marginRight: windowWidth * 0.02, fontWeight: 'bold' }}>AIR & OIL FILTER</Text>
      <Image
        source={require('../../../assets/Parts/periodicServices/acservices.png')}
        style={{ height: windowHeight * 0.04, width: windowHeight * 0.03, resizeMode: 'contain', marginRight: windowWidth * 0.03 }}
      />
    </View>
  </View>
</View>
<View >
  <Text style={{ fontSize: windowWidth * 0.07, marginHorizontal: windowWidth * 0.02, fontWeight: 'bold', fontFamily: 'serif' }}>Scheduled Packages</Text>
</View>
      
      <FlatList
        data={item}
        renderItem={renderItem}
        keyExtractor={item => item.id}
        />

<View style={styles.imageContainer}>
        <Image
          source={require('../../../assets/Parts/periodicServices/carimage2.png')}
          style={{ height: windowHeight * 0.17, width: windowWidth * 0.5, resizeMode: 'contain' }}
        />

        <View style={styles.container2}>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Text style={{ fontSize: windowWidth * 0.025, marginRight: windowWidth * 0.02, fontWeight: 'bold' }}>COMPLETE CLEANING</Text>
            <Image
              source={require('../../../assets/Parts/periodicServices/complete cleaning.png')}
              style={{ height: windowHeight * 0.04, width: windowHeight * 0.03, resizeMode: 'contain', marginRight: windowWidth * 0.03 }}
            />
          </View>

          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Text style={{ fontSize: windowWidth * 0.025, marginRight: windowWidth * 0.02, fontWeight: 'bold' }}>25 POINT INSPECTION </Text>
            <Image
              source={require('../../../assets/Parts/periodicServices/point inspection.png')}
              style={{ height: windowHeight * 0.04, width: windowHeight * 0.03, resizeMode: 'contain', marginRight: windowWidth * 0.03 }}
            />
          </View>

          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Text style={{ fontSize: windowWidth * 0.025, marginRight: windowWidth * 0.02, fontWeight: 'bold' }}>DISC & BREAK</Text>
            <Image
              source={require('../../../assets/Parts/periodicServices/acservices.png')}
              style={{ height: windowHeight * 0.04, width: windowHeight * 0.03, resizeMode: 'contain', marginRight: windowWidth * 0.03 }}
            />
          </View>
        </View>
      </View>
      <View >
        <Text style={{  fontSize: windowWidth * 0.07, marginHorizontal: windowWidth * 0.02,fontWeight: 'bold', fontFamily: 'serif' }}>Break Maintenance</Text>
      </View>


           
      <FlatList
        data={dataBreakMaintanence}
        renderItem={renderItem}
        keyExtractor={item => item.id}
        />
        </ScrollView>
    </View>

  );
};


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  suggestedText: {
    position: 'absolute',
    top: 0,
    left: "75%",
    color: 'white',
    borderTopRightRadius: 20,
    borderBottomLeftRadius: 20, 
    backgroundColor: '#00cc83',
    padding: 5,
    fontSize: 13,
    fontWeight: 'bold',
  },
  button: {
    borderWidth:1,
    borderColor: 'black',
    borderRadius: 10,
    width: windowWidth * 0.4,
    height: windowHeight * 0.04,
    margin: windowWidth * 0.02,
    marginRight: windowWidth * 0.04,
    justifyContent: 'center',
  },
  buttonText: {
    textAlign: 'center',
    fontSize: windowWidth * 0.04,
    color: 'black',
  },
  imageContainer: {
    marginTop: windowHeight * 0.05,
  },
  container2: {
    flexDirection: 'column',
    position: 'absolute',
    top: "2%",
    left: "60%",
    gap: windowHeight * 0.001,
  },
  baiscService: {
    backgroundColor:"#fff",
    borderColor:'gray',
    marginTop:25,
    borderWidth: 1,
    borderRadius:20,
    padding: 15,
    width: '80%', 
    height:205,
    alignSelf: 'center', // Center the container horizontally
  },
  serviceDetail: {
    marginTop:windowHeight * 0.006,
    marginBottom: 5, 
    fontSize:12
  },
  priceContainer: {
    flexDirection: 'row', alignItems: 'center',
  },
  discountedPrice: {
    marginTop: 5,
    fontSize: 16,
    fontWeight: 'bold',
  },
  price: {
    fontSize: 16,
    textDecorationLine: 'line-through',
    textDecorationStyle: 'solid',
  },
    discount:{
color:'green'
    },
  Image:{
    position:'absolute',
    left: windowHeight*0.19,
        top: windowHeight*0.05,
    width:"50%",
    height:"60%",
    resizeMode:'cover',
  },
  imageWithBorderRadius: {
    borderWidth: 1,
    borderRadius: 20,
    borderColor:'gray',
  },
  activeButton: {
    backgroundColor: '#00B7DE',
  },


  addToCartButton: {
    position: 'absolute',
    top: "80%",
    left:windowHeight*0.245,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#00B7DE',
    padding: 10,
    borderRadius: 5,
    width: 70,
    zIndex: 1, 
  },
  addToCartButtonText: {
    color: '#00B7DE',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },

});
