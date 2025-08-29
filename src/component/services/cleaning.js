import { StyleSheet, Text, View, TouchableOpacity, Image, Dimensions, ScrollView } from 'react-native';
import { useRef, useState } from 'react';

const windowWidth = Dimensions.get('window').width;
const windowHeight = Dimensions.get('window').height;

export const cleaning = () => {
    const scrollRef = useRef(null);
  const [currentSection, setCurrentSection] = useState('Winter Special'); 

  const scrollToWinterSpecial = () => {
    if (scrollRef.current) {
      const y = 0;
      scrollRef.current.scrollTo({ y, animated: true });
    }
    setCurrentSection('Winter Special') 
  };
  
  const scrollToSpan = () => {
    if (scrollRef.current) {
      const y = windowHeight * 0.9;
      scrollRef.current.scrollTo({ y, animated: true });
    }
    setCurrentSection('Spa'); 
  };
  
  const scrollToInspection = () => {
    if (scrollRef.current) {
      const y = windowHeight * 2.99;
      scrollRef.current.scrollTo({ y, animated: true });
    }
    setCurrentSection('Inspection'); 
  };
  
  
  const scrollToSunroof = () => {
    if (scrollRef.current) {
      const y = windowHeight * 6.4;
      scrollRef.current.scrollTo({ y, animated: true });
    }
    setCurrentSection('cSunroof'); 
  };
  

  const handleScroll = (event) => {
    const { y } = event.nativeEvent.contentOffset;
    if (y < windowHeight * 0.9) {
      setCurrentSection('Winter Special');
    } else if (y < windowHeight * 2.97) {
      setCurrentSection('Span');
    } else if (y < windowHeight * 6.4) {
      setCurrentSection('Inspection');
    }else {
      setCurrentSection('CSunroof');
    }
  };


     return (
    <View style={styles.container}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.buttonContainer}>
        <TouchableOpacity
          style={[styles.button,{ width: windowWidth * 0.35}, currentSection === 'Winter Special' ? styles.activeButton : null]}
          onPress={scrollToWinterSpecial}>
          <Text style={styles.buttonText}>Winter Special</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, currentSection === 'Spa' ? styles.activeButton : null]}
          onPress={scrollToSpan}>
          <Text style={styles.buttonText}>Spa</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, currentSection === 'Inspection' ? styles.activeButton : null]}
          onPress={scrollToInspection}>
          <Text style={styles.buttonText}>Inspection</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[,styles.button, currentSection === 'CSunroof' ? styles.activeButton : null]}
          onPress={scrollToSunroof}>
          <Text style={styles.buttonText}>Sunroof</Text>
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
  <Text style={{  fontSize: windowWidth * 0.07, marginHorizontal: windowWidth * 0.02,fontWeight: 'bold', fontFamily: 'serif' }}>Winter Special</Text>
</View>


      <View style={styles.baiscService }>
        <Image source={require('../../../assets/Parts/cleaning/Winter care Special.jpg')} style={[styles.Image, styles.imageWithBorderRadius]} />
  <Text style={[styles.serviceText, { fontSize: 14, fontWeight: 'bold', fontFamily: 'serif' }]}>Winter care Special</Text>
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
        <Image source={require('../../../assets/Parts/cleaning/360 Deep cleaning.jpg')} style={[styles.Image, styles.imageWithBorderRadius]} />
  <Text style={[styles.serviceText, { fontSize: 14, fontWeight: 'bold', fontFamily: 'serif' }]}>360 Deep cleaning</Text>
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
  <Text style={{  fontSize: windowWidth * 0.07, marginHorizontal: windowWidth * 0.02,fontWeight: 'bold', fontFamily: 'serif' }}>Spa</Text>
</View>

      <View style={styles.baiscService }>
        <Image source={require('../../../assets/Parts/cleaning/Car Interior Spa.jpg')} style={[styles.Image, styles.imageWithBorderRadius]} />
  <Text style={[styles.serviceText, { fontSize: 14, fontWeight: 'bold', fontFamily: 'serif' }]}>Car Interior Spa</Text>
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
        <Image source={require('../../../assets/Parts/cleaning/Deep All Round Spa.png')} style={[styles.Image, styles.imageWithBorderRadius]} />
  <Text style={[styles.serviceText, { fontSize: 14, fontWeight: 'bold', fontFamily: 'serif' }]}>Deep All Round Spa</Text>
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
        <Image source={require('../../../assets/Parts/cleaning/Premium Top Wash.jpg')} style={[styles.Image, styles.imageWithBorderRadius]} />
  <Text style={[styles.serviceText, { fontSize: 14, fontWeight: 'bold', fontFamily: 'serif' }]}>Premium Top Wash</Text>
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
        <Image source={require('../../../assets/Parts/cleaning/Car Wash & wax.jpg')} style={[styles.Image, styles.imageWithBorderRadius]} />
  <Text style={[styles.serviceText, { fontSize: 14, fontWeight: 'bold', fontFamily: 'serif' }]}>Car Wash & wax</Text>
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
        <Image source={require('../../../assets/Parts/cleaning/Car Rubbing & Polishing.jpg')} style={[styles.Image, styles.imageWithBorderRadius]} />
  <Text style={[styles.serviceText, { fontSize: 14, fontWeight: 'bold', fontFamily: 'serif' }]}>Car Rubbing & Polishing</Text>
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
        <Image source={require('../../../assets/Parts/cleaning/Rat Pest Repellent Treatment.jpg')} style={[styles.Image, styles.imageWithBorderRadius]} />
  <Text style={[styles.serviceText, { fontSize: 14, fontWeight: 'bold', fontFamily: 'serif' }]}>Rat/Pest Repellent{'\n'}Treatment</Text>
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
  <Text style={{  fontSize: windowWidth * 0.07, marginHorizontal: windowWidth * 0.02,fontWeight: 'bold', fontFamily: 'serif' }}>Inspection</Text>
</View>

<View style={styles.baiscService }>
        <Image source={require('../../../assets/Parts/cleaning/Car Inspection Diagnostics.jpg')} style={[styles.Image, styles.imageWithBorderRadius]} />
  <Text style={[styles.serviceText, { fontSize: 14, fontWeight: 'bold', fontFamily: 'serif' }]}>Car Inspection/{'\n'}Diagnostics</Text>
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
  <Text style={{  fontSize: windowWidth * 0.07, marginHorizontal: windowWidth * 0.02,fontWeight: 'bold', fontFamily: 'serif' }}>Sunroof</Text>
</View>

<View style={styles.baiscService }>
        <Image source={require('../../../assets/Parts/cleaning/Sunroof Services.jpg')} style={[styles.Image, styles.imageWithBorderRadius]} />
  <Text style={[styles.serviceText, { fontSize: 14, fontWeight: 'bold', fontFamily: 'serif' }]}>Sunroof Services</Text>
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
  }

})