import { StyleSheet, Text, View, TouchableOpacity, Image, Dimensions, ScrollView } from 'react-native';
import { useRef, useState } from 'react';

const windowWidth = Dimensions.get('window').width;
const windowHeight = Dimensions.get('window').height;

export const ACservice = () => {

  const scrollRef = useRef(null);
  const [currentSection, setCurrentSection] = useState('Service Packages'); 
  const scrollToServicePackages = () => {
    if (scrollRef.current) {
      const y = 0;
      scrollRef.current.scrollTo({ y, animated: true });
    }
    setCurrentSection('Service Packages'); 
  };
  
  const scrollToAcFitments = () => {
    if (scrollRef.current) {
      const y = windowHeight * 0.57;
      scrollRef.current.scrollTo({ y, animated: true });
    }
    setCurrentSection('Ac Fitments'); 
  };
  
  const scrollToRadiator = () => {
    if (scrollRef.current) {
      const y = windowHeight * 2.3;
      scrollRef.current.scrollTo({ y, animated: true });
    }
    setCurrentSection('Radiator'); 
  };
  
  const handleScroll = (event) => {
    const { y } = event.nativeEvent.contentOffset;
    if (y < windowHeight * 0.56) {
      setCurrentSection('Service Packages');
    } else if (y < windowHeight * 2.2) {
      setCurrentSection('Ac Fitments');
    } else {
      setCurrentSection('Radiator');
    }
  };
  return (
    <View style={styles.container}>
    <View style={{ flexDirection: 'row', marginHorizontal: windowWidth * 0.05 }}>
      <TouchableOpacity
        style={[styles.button, currentSection === 'Service Packages' ? styles.activeButton : null]}
        onPress={scrollToServicePackages}>
        <Text style={styles.buttonText}>Service Packages</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.button, currentSection === 'Ac Fitments' ? styles.activeButton : null]}
        onPress={scrollToAcFitments}>
        <Text style={styles.buttonText}>Ac Fitments</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.button, currentSection === 'Radiator' ? styles.activeButton : null]}
        onPress={scrollToRadiator}>
        <Text style={styles.buttonText}>Radiator</Text>
      </TouchableOpacity>
    </View>
    <ScrollView ref={scrollRef} onScroll={handleScroll} scrollEventThrottle={16}>
    <View>
  <Text style={{ fontSize: windowWidth * 0.048,fontWeight: 'bold', marginHorizontal: windowWidth * 0.29, fontFamily: 'serif', marginTop: windowHeight * 0.01, textAlign: 'center' }}>Service Packages</Text>
</View>


      <View style={styles.baiscService }>
        <Image source={require('../../../assets/Parts/AC services/Regular AC Service.jpeg')} style={[styles.Image, styles.imageWithBorderRadius]} />
  <Text style={[styles.serviceText, { fontSize: 16, fontWeight: 'bold', fontFamily: 'serif' }]}>Regular AC Service</Text>
  <Text style={styles.serviceText}>Every 5000 Km/ 3 Months</Text>
  <Text style={styles.serviceText}>Takes 4 Hour</Text>
  <Text style={styles.serviceText}>1 Month Warranty</Text>
  <Text style={styles.serviceText}>Includes 9 Services</Text>
  <View style={{ flexDirection: 'row', alignItems: 'center' }}>
    <Text style={styles.serviceText}>₹ 3000</Text>
    <Text style={[styles.serviceText, { color: "black" }]}> ₹ 2000 </Text>
    <Text style={[styles.serviceText, { color: 'green' }]}>40% OFF</Text>
  </View>
     <TouchableOpacity onPress={() => this.addToCart()} style={styles.addToCartButton}>
    <Text style={styles.addToCartButtonText}>Add</Text>
  </TouchableOpacity>
</View>

<View style={styles.baiscService }>
        <Image source={require('../../../assets/Parts/AC services/High Performance AC Service.jpg')} style={[styles.Image, styles.imageWithBorderRadius]} />
  <Text style={[styles.serviceText, { fontSize: 16, fontWeight: 'bold', fontFamily: 'serif' }]}>High Performance AC Service</Text>
  <Text style={styles.serviceText}>Every 5000 Km/ 3 Months</Text>
  <Text style={styles.serviceText}>Takes 4 Hour</Text>
  <Text style={styles.serviceText}>1 Month Warranty</Text>
  <Text style={styles.serviceText}>Includes 9 Services</Text>
  <View style={{ flexDirection: 'row', alignItems: 'center' }}>
    <Text style={styles.serviceText}>₹ 3000</Text>
    <Text style={[styles.serviceText, { color: "black" }]}> ₹ 2000 </Text>
    <Text style={[styles.serviceText, { color: 'green' }]}>40% OFF</Text>
  </View>
     <TouchableOpacity onPress={() => this.addToCart()} style={styles.addToCartButton}>
    <Text style={styles.addToCartButtonText}>Add</Text>
  </TouchableOpacity>
</View>


<View>
  <Text style={{ fontSize: windowWidth * 0.06,fontWeight: 'bold', marginHorizontal: windowWidth * 0.29, fontFamily: 'serif', marginTop: windowHeight * 0.01, textAlign: 'center' }}>Ac Fitments</Text>
</View>


<View style={styles.baiscService }>
        <Image source={require('../../../assets/Parts/AC services/Cooling Coil Replacement.jpg')} style={[styles.Image, styles.imageWithBorderRadius]} />
  <Text style={[styles.serviceText, { fontSize: 16, fontWeight: 'bold', fontFamily: 'serif' }]}>Cooling Coil Replacement</Text>
  <Text style={styles.serviceText}>Every 5000 Km/ 3 Months</Text>
  <Text style={styles.serviceText}>Takes 4 Hour</Text>
  <Text style={styles.serviceText}>1 Month Warranty</Text>
  <Text style={styles.serviceText}>Includes 9 Services</Text>
  <View style={{ flexDirection: 'row', alignItems: 'center' }}>
    <Text style={styles.serviceText}>₹ 3000</Text>
    <Text style={[styles.serviceText, { color: "black" }]}> ₹ 2000 </Text>
    <Text style={[styles.serviceText, { color: 'green' }]}>40% OFF</Text>
  </View>
     <TouchableOpacity onPress={() => this.addToCart()} style={styles.addToCartButton}>
    <Text style={styles.addToCartButtonText}>Add</Text>
  </TouchableOpacity>
</View>


<View style={styles.baiscService }>
        <Image source={require('../../../assets/Parts/AC services/Condenser Replacement.jpg')} style={[styles.Image, styles.imageWithBorderRadius]} />
  <Text style={[styles.serviceText, { fontSize: 16, fontWeight: 'bold', fontFamily: 'serif' }]}>Condenser Replacement</Text>
  <Text style={styles.serviceText}>Every 5000 Km/ 3 Months</Text>
  <Text style={styles.serviceText}>Takes 4 Hour</Text>
  <Text style={styles.serviceText}>1 Month Warranty</Text>
  <Text style={styles.serviceText}>Includes 9 Services</Text>
  <View style={{ flexDirection: 'row', alignItems: 'center' }}>
    <Text style={styles.serviceText}>₹ 3000</Text>
    <Text style={[styles.serviceText, { color: "black" }]}> ₹ 2000 </Text>
    <Text style={[styles.serviceText, { color: 'green' }]}>40% OFF</Text>
  </View>
     <TouchableOpacity onPress={() => this.addToCart()} style={styles.addToCartButton}>
    <Text style={styles.addToCartButtonText}>Add</Text>
  </TouchableOpacity>
</View>


<View style={styles.baiscService }>
        <Image source={require('../../../assets/Parts/AC services/Compressor Replacement.jpg')} style={[styles.Image, styles.imageWithBorderRadius]} />
  <Text style={[styles.serviceText, { fontSize: 16, fontWeight: 'bold', fontFamily: 'serif' }]}>Compressor Replacement</Text>
  <Text style={styles.serviceText}>Every 5000 Km/ 3 Months</Text>
  <Text style={styles.serviceText}>Takes 4 Hour</Text>
  <Text style={styles.serviceText}>1 Month Warranty</Text>
  <Text style={styles.serviceText}>Includes 9 Services</Text>
  <View style={{ flexDirection: 'row', alignItems: 'center' }}>
    <Text style={styles.serviceText}>₹ 3000</Text>
    <Text style={[styles.serviceText, { color: "black" }]}> ₹ 2000 </Text>
    <Text style={[styles.serviceText, { color: 'green' }]}>40% OFF</Text>
  </View>
     <TouchableOpacity onPress={() => this.addToCart()} style={styles.addToCartButton}>
    <Text style={styles.addToCartButtonText}>Add</Text>
  </TouchableOpacity>
</View>


<View style={styles.baiscService }>
        <Image source={require('../../../assets/Parts/AC services/Heating Coil Replacement.jpeg')} style={[styles.Image, styles.imageWithBorderRadius]} />
  <Text style={[styles.serviceText, { fontSize: 16, fontWeight: 'bold', fontFamily: 'serif' }]}>Heating Coil Replacement</Text>
  <Text style={styles.serviceText}>Every 5000 Km/ 3 Months</Text>
  <Text style={styles.serviceText}>Takes 4 Hour</Text>
  <Text style={styles.serviceText}>1 Month Warranty</Text>
  <Text style={styles.serviceText}>Includes 9 Services</Text>
  <View style={{ flexDirection: 'row', alignItems: 'center' }}>
    <Text style={styles.serviceText}>₹ 3000</Text>
    <Text style={[styles.serviceText, { color: "black" }]}> ₹ 2000 </Text>
    <Text style={[styles.serviceText, { color: 'green' }]}>40% OFF</Text>
  </View>
     <TouchableOpacity onPress={() => this.addToCart()} style={styles.addToCartButton}>
    <Text style={styles.addToCartButtonText}>Add</Text>
  </TouchableOpacity>
</View>


<View style={styles.baiscService }>
        <Image source={require('../../../assets/Parts/AC services/V-Belt Replacement.jpg')} style={[styles.Image, styles.imageWithBorderRadius]} />
  <Text style={[styles.serviceText, { fontSize: 16, fontWeight: 'bold', fontFamily: 'serif' }]}>V-Belt Replacement</Text>
  <Text style={styles.serviceText}>Every 5000 Km/ 3 Months</Text>
  <Text style={styles.serviceText}>Takes 4 Hour</Text>
  <Text style={styles.serviceText}>1 Month Warranty</Text>
  <Text style={styles.serviceText}>Includes 9 Services</Text>
  <View style={{ flexDirection: 'row', alignItems: 'center' }}>
    <Text style={styles.serviceText}>₹ 3000</Text>
    <Text style={[styles.serviceText, { color: "black" }]}> ₹ 2000 </Text>
    <Text style={[styles.serviceText, { color: 'green' }]}>40% OFF</Text>
  </View>
     <TouchableOpacity onPress={() => this.addToCart()} style={styles.addToCartButton}>
    <Text style={styles.addToCartButtonText}>Add</Text>
  </TouchableOpacity>
</View>


<View style={styles.baiscService }>
        <Image source={require('../../../assets/Parts/AC services/AC Blower Motor.jpg')} style={[styles.Image, styles.imageWithBorderRadius]} />
  <Text style={[styles.serviceText, { fontSize: 16, fontWeight: 'bold', fontFamily: 'serif' }]}>AC Blower Motor{'\n'} Replacement</Text>
  <Text style={styles.serviceText}>Every 5000 Km/ 3 Months</Text>
  <Text style={styles.serviceText}>Takes 4 Hour</Text>
  <Text style={styles.serviceText}>1 Month Warranty</Text>
  <Text style={styles.serviceText}>Includes 9 Services</Text>
  <View style={{ flexDirection: 'row', alignItems: 'center' }}>
    <Text style={styles.serviceText}>₹ 3000</Text>
    <Text style={[styles.serviceText, { color: "black" }]}> ₹ 2000 </Text>
    <Text style={[styles.serviceText, { color: 'green' }]}>40% OFF</Text>
  </View>
  <TouchableOpacity onPress={() => this.addToCart()} style={styles.addToCartButton}>
    <Text style={styles.addToCartButtonText}>Add</Text>
  </TouchableOpacity>
</View>


<View>
  <Text style={{ fontSize: windowWidth * 0.07,fontWeight: 'bold', marginHorizontal: windowWidth * 0.29, fontFamily: 'serif', marginTop: windowHeight * 0.01, textAlign: 'center' }}>Radiator</Text>
</View>


<View style={styles.baiscService }>
        <Image source={require('../../../assets/Parts/AC services/Radiator Replacement.jpeg')} style={[styles.Image, styles.imageWithBorderRadius]} />
  <Text style={[styles.serviceText, { fontSize: 16, fontWeight: 'bold', fontFamily: 'serif' }]}>Radiator Replacement</Text>
  <Text style={styles.serviceText}>Every 5000 Km/ 3 Months</Text>
  <Text style={styles.serviceText}>Takes 4 Hour</Text>
  <Text style={styles.serviceText}>1 Month Warranty</Text>
  <Text style={styles.serviceText}>Includes 9 Services</Text>
  <View style={{ flexDirection: 'row', alignItems: 'center' }}>
    <Text style={styles.serviceText}>₹ 3000</Text>
    <Text style={[styles.serviceText, { color: "black" }]}> ₹ 2000 </Text>
    <Text style={[styles.serviceText, { color: 'green' }]}>40% OFF</Text>
  </View>
  <TouchableOpacity onPress={() => this.addToCart()} style={styles.addToCartButton}>
    <Text style={styles.addToCartButtonText}>Add</Text>
  </TouchableOpacity>
</View>



<View style={styles.baiscService }>
        <Image source={require('../../../assets/Parts/AC services/Radiator Fan Motor.jpeg')} style={[styles.Image, styles.imageWithBorderRadius]} />
  <Text style={[styles.serviceText, { fontSize: 16, fontWeight: 'bold', fontFamily: 'serif' }]}>Radiator Fan Motor{'\n'}Replacement</Text>
  <Text style={styles.serviceText}>Every 5000 Km/ 3 Months</Text>
  <Text style={styles.serviceText}>Takes 4 Hour</Text>
  <Text style={styles.serviceText}>1 Month Warranty</Text>
  <Text style={styles.serviceText}>Includes 9 Services</Text>
  <View style={{ flexDirection: 'row', alignItems: 'center' }}>
    <Text style={styles.serviceText}>₹ 3000</Text>
    <Text style={[styles.serviceText, { color: "black" }]}> ₹ 2000 </Text>
    <Text style={[styles.serviceText, { color: 'green' }]}>40% OFF</Text>
  </View>
  <TouchableOpacity onPress={() => this.addToCart()} style={styles.addToCartButton}>
    <Text style={styles.addToCartButtonText}>Add</Text>
  </TouchableOpacity>
</View>



<View style={styles.baiscService }>
        <Image source={require('../../../assets/Parts/AC services/Radiator Flush & Cleaning.jpg')} style={[styles.Image, styles.imageWithBorderRadius]} />
  <Text style={[styles.serviceText, { fontSize: 16, fontWeight: 'bold', fontFamily: 'serif' }]}>Radiator Flush &{'\n'}Cleaning</Text>
  <Text style={styles.serviceText}>Every 5000 Km/ 3 Months</Text>
  <Text style={styles.serviceText}>Takes 4 Hour</Text>
  <Text style={styles.serviceText}>1 Month Warranty</Text>
  <Text style={styles.serviceText}>Includes 9 Services</Text>
  <View style={{ flexDirection: 'row', alignItems: 'center' }}>
    <Text style={styles.serviceText}>₹ 3000</Text>
    <Text style={[styles.serviceText, { color: "black" }]}> ₹ 2000 </Text>
    <Text style={[styles.serviceText, { color: 'green' }]}>40% OFF</Text>
  </View>
  <TouchableOpacity onPress={() => this.addToCart()} style={styles.addToCartButton}>
    <Text style={styles.addToCartButtonText}>Add</Text>
  </TouchableOpacity>
</View>
</ScrollView>
    </View>
  )
}


const styles = StyleSheet.create(
  
  { container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  
  button: {
    borderWidth:1,
    borderColor: 'black',
    borderRadius: 10,
    width: windowWidth * 0.25,
    height: windowHeight * 0.04,
    margin: windowWidth * 0.02,
    marginRight: windowWidth * 0.04,
    justifyContent: 'center',
  },
  buttonText: {
    textAlign: 'center',
    fontSize: windowWidth * 0.03,
    color: 'black',
  },
  textOverlay: {
    position: 'absolute',
    top: 100,
    left: 10,
    bottom: 0,

  },
  overlayText: {
    color: 'white',
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    textShadowColor: 'black',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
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
  Image:{
    position:'absolute',
    left: windowHeight*0.19,
        top:50,
    width:"50%",
    height:"60%",
    resizeMode:'cover',
  },
  imageWithBorderRadius: {
    borderWidth: 1,
    borderRadius: 20,
    borderColor:'gray',
  },
  serviceText: {
    marginTop:windowHeight * 0.006,
    marginBottom: 5, 
    fontSize:10
  },
  activeButton: {
    backgroundColor: '#00B7DE',
  },
  addToCartButton: {
    position: 'absolute',
    top: "75%",
    left:windowHeight*0.25,
    backgroundColor: '#00B7DE',
    padding: 10,
    borderRadius: 5,
    zIndex: 1, // Ensures the button is above the image
  },
  addToCartButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
})