import { StyleSheet, Text, View, TouchableOpacity, Image, Dimensions, ScrollView } from 'react-native';
import { useRef, useState } from 'react';

const windowWidth = Dimensions.get('window').width;
const windowHeight = Dimensions.get('window').height;

export const Battery = () => {

  const scrollRef = useRef(null);
  const [currentSection, setCurrentSection] = useState('Amarron'); 
  const scrollTAmarron = () => {
    if (scrollRef.current) {
      const y = 0;
      scrollRef.current.scrollTo({ y, animated: true });
    }
    setCurrentSection('Amarron'); 
  };
  
  const scrollToExide = () => {
    if (scrollRef.current) {
      const y = windowHeight * 0.57;
      scrollRef.current.scrollTo({ y, animated: true });
    }
    setCurrentSection('Exide'); 
  };
  
  const scrollToAlternato = () => {
    if (scrollRef.current) {
      const y = windowHeight * 2.3;
      scrollRef.current.scrollTo({ y, animated: true });
    }
    setCurrentSection('Alternato'); 
  };
  
  const handleScroll = (event) => {
    const { y } = event.nativeEvent.contentOffset;
    if (y < windowHeight * 0.56) {
      setCurrentSection('Amarron');
    } else if (y < windowHeight * 2.2) {
      setCurrentSection('Exide');
    } else {
      setCurrentSection('Alternato');
    }
  };
  return (
    <View style={styles.container}>
    <View style={{ flexDirection: 'row', marginHorizontal: windowWidth * 0.05 }}>
      <TouchableOpacity
        style={[styles.button, currentSection === 'Amarron' ? styles.activeButton : null]}
        onPress={scrollTAmarron}>
        <Text style={styles.buttonText}>Amarron</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.button, currentSection === 'Exide' ? styles.activeButton : null]}
        onPress={scrollToExide}>
        <Text style={styles.buttonText}>Exide</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.button, currentSection === 'Alternato' ? styles.activeButton : null]}
        onPress={scrollToAlternato}>
        <Text style={styles.buttonText}>Alternato</Text>
      </TouchableOpacity>
    </View>
    <ScrollView ref={scrollRef} onScroll={handleScroll} scrollEventThrottle={16}>

    <View>
  <Text style={{ fontSize: windowWidth * 0.048,fontWeight: 'bold', marginHorizontal: windowWidth * 0.29, fontFamily: 'serif', marginTop: windowHeight * 0.01, textAlign: 'center' }}>Amaron </Text>
</View>


      <View style={styles.baiscService }>
        <Image source={require('../../../assets/Parts/Battary/Amaron66.jpg')} style={[styles.Image, styles.imageWithBorderRadius]} />
  <Text style={[styles.serviceText, { fontSize: 16, fontWeight: 'bold', fontFamily: 'serif' }]}>Amaron (66 Month{'\n'} Warranty)</Text>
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
        <Image source={require('../../../assets/Parts/Battary/Amaron55.jpg')} style={[styles.Image, styles.imageWithBorderRadius]} />
  <Text style={[styles.serviceText, { fontSize: 16, fontWeight: 'bold', fontFamily: 'serif' }]}>Amaron (55 Month{'\n'} Warranty)</Text>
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
  <Text style={{ fontSize: windowWidth * 0.06,fontWeight: 'bold', marginHorizontal: windowWidth * 0.29, fontFamily: 'serif', marginTop: windowHeight * 0.01, textAlign: 'center' }}>Exide</Text>
</View>


<View style={styles.baiscService }>
        <Image source={require('../../../assets/Parts/Battary/Exide 55 Month.jpg')} style={[styles.Image, styles.imageWithBorderRadius]} />
  <Text style={[styles.serviceText, { fontSize: 16, fontWeight: 'bold', fontFamily: 'serif' }]}>Exide (55 Month {'\n'}Warranty)</Text>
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
        <Image source={require('../../../assets/Parts/Battary/Exide 66 Month.jpg')} style={[styles.Image, styles.imageWithBorderRadius]} />
  <Text style={[styles.serviceText, { fontSize: 16, fontWeight: 'bold', fontFamily: 'serif' }]}>Exide (66 MONTH{'\n'} Warranty)</Text>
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
  <Text style={{ fontSize: windowWidth * 0.07,fontWeight: 'bold', marginHorizontal: windowWidth * 0.29, fontFamily: 'serif', marginTop: windowHeight * 0.01, textAlign: 'center' }}>Alternator</Text>
</View>


<View style={styles.baiscService }>
        <Image source={require('../../../assets/Parts/Battary/Alternator replacement.jpeg')} style={[styles.Image, styles.imageWithBorderRadius]} />
  <Text style={[styles.serviceText, { fontSize: 16, fontWeight: 'bold', fontFamily: 'serif' }]}>Alternator Replacement</Text>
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
        <Image source={require('../../../assets/Parts/Battary/alternator repair.jpg')} style={[styles.Image, styles.imageWithBorderRadius]} />
  <Text style={[styles.serviceText, { fontSize: 16, fontWeight: 'bold', fontFamily: 'serif' }]}>AlternatoR Repair</Text>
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
    width:"40%",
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
    fontSize:10,
  
  },
  activeButton: {
    backgroundColor: '#00B7DE',
  },
 
  addToCartButton: {
    position: 'absolute',
    top: "80%",
    left:windowHeight*0.22,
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
})