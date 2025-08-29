import { StyleSheet, Text, View, TouchableOpacity, Image, Dimensions, ScrollView } from 'react-native';
import { useRef, useState } from 'react';

const windowWidth = Dimensions.get('window').width;
const windowHeight = Dimensions.get('window').height;

export const Dentail = () => {

  const scrollRef = useRef(null);
  const [currentSection, setCurrentSection] = useState('Front Side'); 


  const scrollToFrontSide = () => {
    if (scrollRef.current) {
      const y = 0;
      scrollRef.current.scrollTo({ y, animated: true });
    }
    setCurrentSection('Front Side'); 
  };
  
  const scrollToRearSide = () => {
    if (scrollRef.current) {
      const y = windowHeight * 0.9;
      scrollRef.current.scrollTo({ y, animated: true });
    }
    setCurrentSection('Rear Side'); 
  };
  
  const scrollToWholeBody = () => {
    if (scrollRef.current) {
      const y = windowHeight * 2.99;
      scrollRef.current.scrollTo({ y, animated: true });
    }
    setCurrentSection('Whole Body'); 
  };
  
  
  const scrollToLeftSide = () => {
    if (scrollRef.current) {
      const y = windowHeight * 6.4;
      scrollRef.current.scrollTo({ y, animated: true });
    }
    setCurrentSection('Left Side'); 
  };
  
  const scrollToRightSide = () => {
    if (scrollRef.current) {
      const y = 0;
      scrollRef.current.scrollTo({ y, animated: true });
    }
    setCurrentSection('Right Side ');
  };
  
  const handleScroll = (event) => {
    const { y } = event.nativeEvent.contentOffset;
    if (y < windowHeight * 0.9) {
      setCurrentSection('Front Side');
    } else if (y < windowHeight * 2.97) {
      setCurrentSection('Rear Side');
    } else if (y < windowHeight * 6.4) {
      setCurrentSection('Whole Body');
    }else {
      setCurrentSection('Left Side');
    }
  };


     return (
    <View style={styles.container}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.buttonContainer}>
        <TouchableOpacity
          style={[styles.button, currentSection === 'Front Side' ? styles.activeButton : null]}
          onPress={scrollToFrontSide}>
          <Text style={styles.buttonText}>Front Side</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, currentSection === 'Rear Side' ? styles.activeButton : null]}
          onPress={scrollToRearSide}>
          <Text style={styles.buttonText}>Rear Side</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, currentSection === 'Whole Body' ? styles.activeButton : null]}
          onPress={scrollToWholeBody}>
          <Text style={styles.buttonText}>Whole Body</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, currentSection === 'Left Side' ? styles.activeButton : null]}
          onPress={scrollToLeftSide}>
          <Text style={styles.buttonText}>Left Side</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, currentSection === 'Right Side' ? styles.activeButton : null]}
          onPress={scrollToRightSide}>
          <Text style={styles.buttonText}>Right Side</Text>
        </TouchableOpacity>
      </ScrollView>

      <ScrollView ref={scrollRef} onScroll={handleScroll} scrollEventThrottle={16}>
      <View style={styles.imageContainer}>
  <Image
    source={require('../../../assets/Parts/MechanicalIssue/Stering Assembly.jpeg')}
    style={{ height: windowHeight * 0.3, width: windowWidth * 1, resizeMode: 'contain', marginTop: windowHeight * 0.02 }}
  />
</View>

<View>
  <Text style={{ fontSize: windowWidth * 0.07,fontWeight: 'bold', marginHorizontal: windowWidth * 0.29, fontFamily: 'serif', marginTop: windowHeight * 0.01, textAlign: 'center' }}>Front Side</Text>
</View>


      <View style={styles.baiscService }>
        <Image source={require('../../../assets/Parts/MechanicalIssue/ESP Module Repair.jpg')} style={[styles.Image, styles.imageWithBorderRadius]} />
  <Text style={[styles.serviceText, { fontSize: 14, fontWeight: 'bold', fontFamily: 'serif' }]}>Front Bumper Paint</Text>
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
        <Image source={require('../../../assets/Parts/MechanicalIssue/Steering Rack Repair.jpg')} style={[styles.Image, styles.imageWithBorderRadius]} />
  <Text style={[styles.serviceText, { fontSize: 14, fontWeight: 'bold',fontFamily: 'serif' }]}>Bonnet Paint</Text>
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
  <Text style={{ fontSize: windowWidth * 0.07,fontWeight: 'bold', marginHorizontal: windowWidth * 0.29, fontFamily: 'serif', marginTop: windowHeight * 0.01, textAlign: 'center' }}>Rear Side</Text>
</View>


<View style={styles.baiscService }>
        <Image source={require('../../../assets/Parts/MechanicalIssue/Front Shock Absorber Replacement.jpg')} style={[styles.Image, styles.imageWithBorderRadius]} />
  <Text style={[styles.serviceText, { fontSize: 14, fontWeight: 'bold' }]}>Rear Bumper Paint</Text>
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
        <Image source={require('../../../assets/Parts/MechanicalIssue/Rear Shock Absorber Replacement.jpg')} style={[styles.Image, styles.imageWithBorderRadius]} />
  <Text style={[styles.serviceText, { fontSize: 14, fontWeight: 'bold' }]}>Boot Paint</Text>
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
  <Text style={{ fontSize: windowWidth * 0.06,fontWeight: 'bold', marginHorizontal: windowWidth * 0.29, fontFamily: 'serif', marginTop: windowHeight * 0.01, textAlign: 'center' }}>Whole Body</Text>
</View>





<View style={styles.baiscService }>
        <Image source={require('../../../assets/Parts/MechanicalIssue/Silencer Repair.jpg')} style={[styles.Image, styles.imageWithBorderRadius]} />
  <Text style={[styles.serviceText, { fontSize: 14, fontWeight: 'bold' }]}>Full Body Dent Paint</Text>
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
        <Image source={require('../../../assets/Parts/MechanicalIssue/Radiator Replacement.jpeg')} style={[styles.Image, styles.imageWithBorderRadius]} />
  <Text style={[styles.serviceText, { fontSize: 14, fontWeight: 'bold' }]}>Alloy Paint</Text>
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
  <Text style={{ fontSize: windowWidth * 0.06,fontWeight: 'bold', marginHorizontal: windowWidth * 0.29, fontFamily: 'serif', marginTop: windowHeight * 0.01, textAlign: 'center' }}>Left Side</Text>
</View>


<View style={styles.baiscService }>
        <Image source={require('../../../assets/Parts/MechanicalIssue/Noises With Car Suspension & Steering.jpeg')} style={[styles.Image, styles.imageWithBorderRadius]} />
  <Text style={[styles.serviceText, { fontSize: 14, fontWeight: 'bold' }]}>Left Finder Paint</Text>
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
        <Image source={require('../../../assets/Parts/MechanicalIssue/Faulty Electricals.jpg')} style={[styles.Image, styles.imageWithBorderRadius]} />
  <Text style={[styles.serviceText, { fontSize: 14, fontWeight: 'bold' }]}>Left Front Door Paint</Text>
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
        <Image source={require('../../../assets/Parts/MechanicalIssue/Faulty Electricals.jpg')} style={[styles.Image, styles.imageWithBorderRadius]} />
  <Text style={[styles.serviceText, { fontSize: 14, fontWeight: 'bold' }]}>Left Rear Door Paint</Text>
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
        <Image source={require('../../../assets/Parts/MechanicalIssue/Faulty Electricals.jpg')} style={[styles.Image, styles.imageWithBorderRadius]} />
  <Text style={[styles.serviceText, { fontSize: 14, fontWeight: 'bold' }]}>Left Quarter Panel Paint</Text>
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
        <Image source={require('../../../assets/Parts/MechanicalIssue/Faulty Electricals.jpg')} style={[styles.Image, styles.imageWithBorderRadius]} />
  <Text style={[styles.serviceText, { fontSize: 14, fontWeight: 'bold' }]}>Left Running Board Paint</Text>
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
  <Text style={{ fontSize: windowWidth * 0.06,fontWeight: 'bold', marginHorizontal: windowWidth * 0.29, fontFamily: 'serif', marginTop: windowHeight * 0.01, textAlign: 'center' }}>Custom Issue</Text>
</View>


<View style={styles.baiscService }>
        <Image source={require('../../../assets/Parts/MechanicalIssue/Noises With Car Suspension & Steering.jpeg')} style={[styles.Image, styles.imageWithBorderRadius]} />
  <Text style={[styles.serviceText, { fontSize: 14, fontWeight: 'bold' }]}>Noises With Car{'\n'}Suspension & Steering</Text>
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
        <Image source={require('../../../assets/Parts/MechanicalIssue/Faulty Electricals.jpg')} style={[styles.Image, styles.imageWithBorderRadius]} />
  <Text style={[styles.serviceText, { fontSize: 14, fontWeight: 'bold' }]}>Faulty Electricals</Text>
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
        <Image source={require('../../../assets/Parts/MechanicalIssue/Faulty Electricals.jpg')} style={[styles.Image, styles.imageWithBorderRadius]} />
  <Text style={[styles.serviceText, { fontSize: 14, fontWeight: 'bold' }]}>Faulty Electricals</Text>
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
        <Image source={require('../../../assets/Parts/MechanicalIssue/Faulty Electricals.jpg')} style={[styles.Image, styles.imageWithBorderRadius]} />
  <Text style={[styles.serviceText, { fontSize: 14, fontWeight: 'bold' }]}>Faulty Electricals</Text>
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
        <Image source={require('../../../assets/Parts/MechanicalIssue/Faulty Electricals.jpg')} style={[styles.Image, styles.imageWithBorderRadius]} />
  <Text style={[styles.serviceText, { fontSize: 14, fontWeight: 'bold' }]}>Faulty Electricals</Text>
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