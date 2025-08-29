import { StyleSheet, Text, View, TouchableOpacity, Image, Dimensions, ScrollView } from 'react-native';
import { useRef, useState } from 'react';

const windowWidth = Dimensions.get('window').width;
const windowHeight = Dimensions.get('window').height;

export const Clutch = () => {

  const scrollRef = useRef(null);
  const [currentSection, setCurrentSection] = useState('Clutch'); 

  const scrollToClutch = () => {
    if (scrollRef.current) {
      const y = 0;
      scrollRef.current.scrollTo({ y, animated: true });
    }
    setCurrentSection('Clutch'); 
  };
  
  const scrollToBodyParts = () => {
    if (scrollRef.current) {
      const y = windowHeight * 1.7;
      scrollRef.current.scrollTo({ y, animated: true });
    }
    setCurrentSection('Body Parts'); 
  };
  
  const scrollToCustomIssue = () => {
    if (scrollRef.current) {
      const y = windowHeight * 3.69;
      scrollRef.current.scrollTo({ y, animated: true });
    }
    setCurrentSection('Custom Issue'); 
  };
  
  const handleScroll = (event) => {
    const { y } = event.nativeEvent.contentOffset;
    if (y < windowHeight * 1.6) {
      setCurrentSection('Clutch');
    } else if (y < windowHeight * 3.67) {
      setCurrentSection('Body Parts');
    } else {
      setCurrentSection('Custom Issue');
    }
  };

  return (
    <View style={styles.container}>
    <View style={{ flexDirection: 'row', marginHorizontal: windowWidth * 0.05 }}>
      <TouchableOpacity
        style={[styles.button, currentSection === 'Clutch' ? styles.activeButton : null]}
        onPress={scrollToClutch}>
        <Text style={styles.buttonText}>Clutch</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.button, currentSection === 'Body Parts' ? styles.activeButton : null]}
        onPress={scrollToBodyParts}>
        <Text style={styles.buttonText}>Body Parts</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.button, currentSection === 'Custom Issue' ? styles.activeButton : null]}
        onPress={scrollToCustomIssue}>
        <Text style={styles.buttonText}>Custom Issue</Text>
      </TouchableOpacity>
    </View>

    <ScrollView ref={scrollRef} onScroll={handleScroll} scrollEventThrottle={16}>
      <View style={styles.imageContainer}>
  <Image
    source={require('../../../assets/Parts/CLutch & Fitment/smooth clutch.jpg')}
    style={{ height: windowHeight * 0.3, width: windowWidth * 1, resizeMode: 'contain', marginTop: windowHeight * 0.02 }}
  />
  <View style={styles.textOverlay}>
    <Text style={styles.overlayText}>Smoother Clutch</Text>
    <Text style={[styles.overlayText, {color:'#00B7DE'}]}>Smoothest Drive</Text>
  </View>
</View>

<View>
  <Text style={{ fontSize: windowWidth * 0.07,fontWeight: 'bold', marginHorizontal: windowWidth * 0.29, fontFamily: 'serif', marginTop: windowHeight * 0.01, textAlign: 'center' }}>Clutch</Text>
</View>


      <View style={styles.baiscService }>
        <Image source={require('../../../assets/Parts/CLutch & Fitment/clutch set replacement.jpg')} style={[styles.Image, styles.imageWithBorderRadius]} />
  <Text style={[styles.serviceText, { fontSize: 16, fontWeight: 'bold', fontFamily: 'serif' }]}>Clutch Set Replacement</Text>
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
        <Image source={require('../../../assets/Parts/CLutch & Fitment/flywheel replacement.jpeg')} style={[styles.Image, styles.imageWithBorderRadius]} />
  <Text style={[styles.serviceText, { fontSize: 16, fontWeight: 'bold',fontFamily: 'serif' }]}>Flywheel Replacement</Text>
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
        <Image source={require('../../../assets/Parts/CLutch & Fitment/cluth bearing.jpg')} style={[styles.Image, styles.imageWithBorderRadius]} />
  <Text style={[styles.serviceText, { fontSize: 16, fontWeight: 'bold',fontFamily: 'serif' }]}>Clutch bearing Replacement</Text>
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
        <Image source={require('../../../assets/Parts/CLutch & Fitment/Flywheel Turning.jpg')} style={[styles.Image, styles.imageWithBorderRadius]} />
  <Text style={[styles.serviceText, { fontSize: 16, fontWeight: 'bold',fontFamily: 'serif' }]}>Flywheel Turning</Text>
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
        <Image source={require('../../../assets/Parts/CLutch & Fitment/Clutch Overhaul.jpg')} style={[styles.Image, styles.imageWithBorderRadius]} />
  <Text style={[styles.serviceText, { fontSize: 16, fontWeight: 'bold' }]}>Clutch Overhaul</Text>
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
  <Text style={{ fontSize: windowWidth * 0.07,fontWeight: 'bold', marginHorizontal: windowWidth * 0.29, fontFamily: 'serif', marginTop: windowHeight * 0.01, textAlign: 'center' }}>Body Parts</Text>
</View>


<View style={styles.baiscService }>
        <Image source={require('../../../assets/Parts/CLutch & Fitment/front bumper.jpg')} style={[styles.Image, styles.imageWithBorderRadius]} />
  <Text style={[styles.serviceText, { fontSize: 16, fontWeight: 'bold' }]}>Front Bumper Replacement</Text>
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
        <Image source={require('../../../assets/Parts/CLutch & Fitment/rear bumper.jpg')} style={[styles.Image, styles.imageWithBorderRadius]} />
  <Text style={[styles.serviceText, { fontSize: 16, fontWeight: 'bold' }]}>Rear Bumper Replacement</Text>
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
        <Image source={require('../../../assets/Parts/CLutch & Fitment/Right Front Door Replacement.png')} style={[styles.Image, styles.imageWithBorderRadius]} />
  <Text style={[styles.serviceText, { fontSize: 16, fontWeight: 'bold' }]}>Right Front Door Replacement</Text>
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
        <Image source={require('../../../assets/Parts/CLutch & Fitment/Right Rear Door Replacement.png')} style={[styles.Image, styles.imageWithBorderRadius]} />
  <Text style={[styles.serviceText, { fontSize: 16, fontWeight: 'bold' }]}>Right Rear Door Replacement</Text>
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
        <Image source={require('../../../assets/Parts/CLutch & Fitment/fender.jpg')} style={[styles.Image, styles.imageWithBorderRadius]} />
  <Text style={[styles.serviceText, { fontSize: 16, fontWeight: 'bold' }]}>Fender Replacement</Text>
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
        <Image source={require('../../../assets/Parts/CLutch & Fitment/car boot.png')} style={[styles.Image, styles.imageWithBorderRadius]} />
  <Text style={[styles.serviceText, { fontSize: 16, fontWeight: 'bold' }]}>Boot Replacement</Text>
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
        <Image source={require('../../../assets/Parts/CLutch & Fitment/car bonnet.png')} style={[styles.Image, styles.imageWithBorderRadius]} />
  <Text style={[styles.serviceText, { fontSize: 16, fontWeight: 'bold' }]}>Bonnet Replacement</Text>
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
        <Image source={require('../../../assets/Parts/CLutch & Fitment/Left Front Door Replacement.png')} style={[styles.Image, styles.imageWithBorderRadius]} />
  <Text style={[styles.serviceText, { fontSize: 16, fontWeight: 'bold' }]}>Left Front Door Replacement</Text>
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
        <Image source={require('../../../assets/Parts/CLutch & Fitment/Left rear Door Replacement.png')} style={[styles.Image, styles.imageWithBorderRadius]} />
  <Text style={[styles.serviceText, { fontSize: 16, fontWeight: 'bold' }]}>Left Rear Door Replacement</Text>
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
  <Text style={{ fontSize: windowWidth * 0.06,fontWeight: 'bold', marginHorizontal: windowWidth * 0.29, fontFamily: 'serif', marginTop: windowHeight * 0.01, textAlign: 'center' }}>Custom Issue</Text>
</View>


<View style={styles.baiscService }>
        <Image source={require('../../../assets/Parts/CLutch & Fitment/Clutch & Transmission Troubles.jpg')} style={[styles.Image, styles.imageWithBorderRadius]} />
  <Text style={[styles.serviceText, { fontSize: 16, fontWeight: 'bold' }]}>Clutch & Transmission Troubles</Text>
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
        <Image source={require('../../../assets/Parts/CLutch & Fitment/ABS Issue.jpg')} style={[styles.Image, styles.imageWithBorderRadius]} />
  <Text style={[styles.serviceText, { fontSize: 16, fontWeight: 'bold' }]}>ABS Issue</Text>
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



const styles = StyleSheet.create({
  container: {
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
    resizeMode:'stretch',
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




