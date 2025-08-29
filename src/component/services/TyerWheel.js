import { StyleSheet, Text, View, TouchableOpacity, Image, Dimensions, ScrollView } from 'react-native';
import { useRef, useState } from 'react';

const windowWidth = Dimensions.get('window').width;
const windowHeight = Dimensions.get('window').height;

export const TyerWheel = () => {
    const scrollRef = useRef(null);
  const [currentSection, setCurrentSection] = useState('Apollo'); 

  const scrollToApollo = () => {
    if (scrollRef.current) {
      const y = 0;
      scrollRef.current.scrollTo({ y, animated: true });
    }
    setCurrentSection('Apollo') 
  };
  
  const scrollToBridgestone = () => {
    if (scrollRef.current) {
      const y = windowHeight * 0.9;
      scrollRef.current.scrollTo({ y, animated: true });
    }
    setCurrentSection('Bridgestone'); 
  };
  
  const scrollToCEAT = () => {
    if (scrollRef.current) {
      const y = windowHeight * 2.99;
      scrollRef.current.scrollTo({ y, animated: true });
    }
    setCurrentSection('CEAT'); 
  };
  
  
  const scrollToYokohama = () => {
    if (scrollRef.current) {
      const y = windowHeight * 6.4;
      scrollRef.current.scrollTo({ y, animated: true });
    }
    setCurrentSection('Yokohama'); 
  };
  

  const scrollToGoodYear = () => {
    if (scrollRef.current) {
      const y = windowHeight * 6.4;
      scrollRef.current.scrollTo({ y, animated: true });
    }
    setCurrentSection('Good Year'); 
  };
  

  const scrollToWhellCareServices = () => {
    if (scrollRef.current) {
      const y = windowHeight * 6.4;
      scrollRef.current.scrollTo({ y, animated: true });
    }
    setCurrentSection('Whell Care Services'); 
  };
  

  const handleScroll = (event) => {
    const { y } = event.nativeEvent.contentOffset;
    if (y < windowHeight * 0.9) {
      setCurrentSection('Apollo');
    } else if (y < windowHeight * 2.97) {
      setCurrentSection('Bridgestone');
    } else if (y < windowHeight * 6.4) {
      setCurrentSection('CEAT');
    }
    else if (y < windowHeight * 6.4) {
      setCurrentSection('Yokohama');
    }else if (y < windowHeight * 9.4) {
      setCurrentSection('Good Year');
    }else {
      setCurrentSection('Whell Care Services');
    }
  };


     return (
    <View style={styles.container}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.buttonContainer}>
        <TouchableOpacity
          style={[styles.button, currentSection === 'Apollo' ? styles.activeButton : null]}
          onPress={scrollToApollo}>
          <Text style={styles.buttonText}>Apollo</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, currentSection === 'Bridgestone' ? styles.activeButton : null]}
          onPress={scrollToBridgestone}>
          <Text style={styles.buttonText}>Bridgestone</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, currentSection === 'CEAT' ? styles.activeButton : null]}
          onPress={scrollToCEAT}>
          <Text style={styles.buttonText}>CEAT</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, currentSection === 'Yokohama' ? styles.activeButton : null]}
          onPress={scrollToYokohama}>
          <Text style={styles.buttonText}>Yokohama</Text>
        </TouchableOpacity>

        
        <TouchableOpacity
          style={[styles.button, currentSection === 'Good Year' ? styles.activeButton : null]}
          onPress={scrollToGoodYear}>
          <Text style={styles.buttonText}>Good Year</Text>
        </TouchableOpacity>

        
        <TouchableOpacity
          style={[styles.button,{width: windowWidth * 0.39}, currentSection === 'Whell Care Services' ? styles.activeButton : null]}
          onPress={scrollToWhellCareServices}>
          <Text style={styles.buttonText}>Whell Care Services</Text>
        </TouchableOpacity>
      </ScrollView>

      <ScrollView ref={scrollRef} onScroll={handleScroll} scrollEventThrottle={16}>
      <View style={styles.imageContainer}>
  <Image
    source={require('../../../assets/Parts/MechanicalIssue/Stering Assembly.jpeg')}
    style={{ height: windowHeight * 0.3, width: windowWidth * 1, resizeMode: 'contain',  }}
  />
</View>

<View>
  <Text style={{  fontSize: windowWidth * 0.07, marginHorizontal: windowWidth * 0.02,fontWeight: 'bold', fontFamily: 'serif' }}>Apollo</Text>
</View>


      <View style={styles.baiscService }>
        <Image source={require('../../../assets/Parts/tyer/apollo.jpg')} style={[styles.Image, styles.imageWithBorderRadius]} />
  <Text style={[styles.serviceText, { fontSize: 14, fontWeight: 'bold', fontFamily: 'serif' }]}>Apollo Amazer 4g life</Text>
  <Text style={styles.serviceText}>Every 5000 Km/ 3 Months</Text>
  <Text style={styles.serviceText}>Takes 4 Hour</Text>
  <Text style={styles.serviceText}>1 Month Warranty</Text>
  <Text style={styles.serviceText}>Includes 9 Services</Text>
  <View style={{ flexDirection: 'row', alignItems: 'center' }}>
    <Text style={[styles.serviceText,{  textDecorationLine:"line-through"}]}>₹ 3000</Text>
    <Text style={[styles.serviceText, { color: "black" }]}> ₹ 2000 </Text>
    <Text style={[styles.serviceText, { color: 'green' }]}>40% OFF</Text>
  </View>
   <TouchableOpacity onPress={() => this.addToCart()} style={styles.addToCartButton}>
    <Text style={styles.addToCartButtonText}>Add</Text>
  </TouchableOpacity>
</View>

<View>
  <Text style={{  fontSize: windowWidth * 0.07, marginHorizontal: windowWidth * 0.02,fontWeight: 'bold', fontFamily: 'serif' }}>Bridgestone</Text>
</View>

      <View style={styles.baiscService }>
        <Image source={require('../../../assets/Parts/tyer/bridgestone.jpeg')} style={[styles.Image, styles.imageWithBorderRadius]} />
  <Text style={[styles.serviceText, { fontSize: 14, fontWeight: 'bold', fontFamily: 'serif' }]}>Bridgestone Turanza AR20</Text>
  <Text style={styles.serviceText}>Every 5000 Km/ 3 Months</Text>
  <Text style={styles.serviceText}>Takes 4 Hour</Text>
  <Text style={styles.serviceText}>1 Month Warranty</Text>
  <Text style={styles.serviceText}>Includes 9 Services</Text>
  <View style={{ flexDirection: 'row', alignItems: 'center' }}>
    <Text style={[styles.serviceText,{  textDecorationLine:"line-through"}]}>₹ 3000</Text>
    <Text style={[styles.serviceText, { color: "black" }]}> ₹ 2000 </Text>
    <Text style={[styles.serviceText, { color: 'green' }]}>40% OFF</Text>
  </View>
   <TouchableOpacity onPress={() => this.addToCart()} style={styles.addToCartButton}>
    <Text style={styles.addToCartButtonText}>Add</Text>
  </TouchableOpacity>
</View>


<View>
  <Text style={{  fontSize: windowWidth * 0.07, marginHorizontal: windowWidth * 0.02,fontWeight: 'bold', fontFamily: 'serif' }}>CEAT</Text>
</View>

<View style={styles.baiscService }>
        <Image source={require('../../../assets/Parts/tyer/ceat.jpg')} style={[styles.Image, styles.imageWithBorderRadius]} />
  <Text style={[styles.serviceText, { fontSize: 14, fontWeight: 'bold', fontFamily: 'serif' }]}>CEAT Milaze X3</Text>
  <Text style={styles.serviceText}>Every 5000 Km/ 3 Months</Text>
  <Text style={styles.serviceText}>Takes 4 Hour</Text>
  <Text style={styles.serviceText}>1 Month Warranty</Text>
  <Text style={styles.serviceText}>Includes 9 Services</Text>
  <View style={{ flexDirection: 'row', alignItems: 'center' }}>
    <Text style={[styles.serviceText,{  textDecorationLine:"line-through"}]}>₹ 3000</Text>
    <Text style={[styles.serviceText, { color: "black" }]}> ₹ 2000 </Text>
    <Text style={[styles.serviceText, { color: 'green' }]}>40% OFF</Text>
  </View>
   <TouchableOpacity onPress={() => this.addToCart()} style={styles.addToCartButton}>
    <Text style={styles.addToCartButtonText}>Add</Text>
  </TouchableOpacity>
</View>

<View>
  <Text style={{  fontSize: windowWidth * 0.07, marginHorizontal: windowWidth * 0.02,fontWeight: 'bold', fontFamily: 'serif' }}>Yokohama</Text>
</View>

<View style={styles.baiscService }>
        <Image source={require('../../../assets/Parts/tyer/yokohama.jpeg')} style={[styles.Image, styles.imageWithBorderRadius]} />
  <Text style={[styles.serviceText, { fontSize: 14, fontWeight: 'bold', fontFamily: 'serif' }]}>Yokohama Earth 1 E401</Text>
  <Text style={styles.serviceText}>Every 5000 Km/ 3 Months</Text>
  <Text style={styles.serviceText}>Takes 4 Hour</Text>
  <Text style={styles.serviceText}>1 Month Warranty</Text>
  <Text style={styles.serviceText}>Includes 9 Services</Text>
  <View style={{ flexDirection: 'row', alignItems: 'center' }}>
    <Text style={[styles.serviceText,{  textDecorationLine:"line-through"}]}>₹ 3000</Text>
    <Text style={[styles.serviceText, { color: "black" }]}> ₹ 2000 </Text>
    <Text style={[styles.serviceText, { color: 'green' }]}>40% OFF</Text>
  </View>
   <TouchableOpacity onPress={() => this.addToCart()} style={styles.addToCartButton}>
    <Text style={styles.addToCartButtonText}>Add</Text>
  </TouchableOpacity>
</View>

<View>
  <Text style={{  fontSize: windowWidth * 0.07, marginHorizontal: windowWidth * 0.02,fontWeight: 'bold', fontFamily: 'serif' }}>GoodYear</Text>
</View>

<View style={styles.baiscService }>
        <Image source={require('../../../assets/Parts/tyer/goodyear.jpg')} style={[styles.Image, styles.imageWithBorderRadius]} />
  <Text style={[styles.serviceText, { fontSize: 14, fontWeight: 'bold', fontFamily: 'serif' }]}>GoodYear GT3</Text>
  <Text style={styles.serviceText}>Every 5000 Km/ 3 Months</Text>
  <Text style={styles.serviceText}>Takes 4 Hour</Text>
  <Text style={styles.serviceText}>1 Month Warranty</Text>
  <Text style={styles.serviceText}>Includes 9 Services</Text>
  <View style={{ flexDirection: 'row', alignItems: 'center' }}>
    <Text style={[styles.serviceText,{  textDecorationLine:"line-through"}]}>₹ 3000</Text>
    <Text style={[styles.serviceText, { color: "black" }]}> ₹ 2000 </Text>
    <Text style={[styles.serviceText, { color: 'green' }]}>40% OFF</Text>
  </View>
   <TouchableOpacity onPress={() => this.addToCart()} style={styles.addToCartButton}>
    <Text style={styles.addToCartButtonText}>Add</Text>
  </TouchableOpacity>
</View>

<View>
  <Text style={{  fontSize: windowWidth * 0.07, marginHorizontal: windowWidth * 0.02,fontWeight: 'bold', fontFamily: 'serif' }}>Wheel Care Service</Text>
</View>

<View style={styles.baiscService }>
        <Image source={require('../../../assets/Parts/tyer/wheel care.jpg')} style={[styles.Image, styles.imageWithBorderRadius]} />
  <Text style={[styles.serviceText, { fontSize: 14, fontWeight: 'bold', fontFamily: 'serif' }]}>Complete Wheel Care</Text>
  <Text style={styles.serviceText}>Every 5000 Km/ 3 Months</Text>
  <Text style={styles.serviceText}>Takes 4 Hour</Text>
  <Text style={styles.serviceText}>1 Month Warranty</Text>
  <Text style={styles.serviceText}>Includes 9 Services</Text>
  <View style={{ flexDirection: 'row', alignItems: 'center' }}>
    <Text style={[styles.serviceText,{  textDecorationLine:"line-through"}]}>₹ 3000</Text>
    <Text style={[styles.serviceText, { color: "black" }]}> ₹ 2000 </Text>
    <Text style={[styles.serviceText, { color: 'green' }]}>40% OFF</Text>
  </View>
   <TouchableOpacity onPress={() => this.addToCart()} style={styles.addToCartButton}>
    <Text style={styles.addToCartButtonText}>Add</Text>
  </TouchableOpacity>
</View>

<View style={styles.baiscService }>
        <Image source={require('../../../assets/Parts/tyer/Mud Flaps.jpg')} style={[styles.Image, styles.imageWithBorderRadius]} />
  <Text style={[styles.serviceText, { fontSize: 14, fontWeight: 'bold', fontFamily: 'serif' }]}>Mud Flaps</Text>
  <Text style={styles.serviceText}>Every 5000 Km/ 3 Months</Text>
  <Text style={styles.serviceText}>Takes 4 Hour</Text>
  <Text style={styles.serviceText}>1 Month Warranty</Text>
  <Text style={styles.serviceText}>Includes 9 Services</Text>
  <View style={{ flexDirection: 'row', alignItems: 'center' }}>
    <Text style={[styles.serviceText,{  textDecorationLine:"line-through"}]}>₹ 3000</Text>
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
    width: windowWidth * 0.25,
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
  serviceText: {
    marginTop:windowHeight * 0.006,
    marginBottom: 5, 
    fontSize:10
  },
  Image:{
    position:'absolute',
    left: windowHeight*0.19,
        top: windowHeight*0.05,
    width:"50%",
    height:"60%",
    resizeMode:'stretch',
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
    left:windowHeight*0.23,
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
  }

})