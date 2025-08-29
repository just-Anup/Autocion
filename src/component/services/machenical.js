import { StyleSheet, Text, View, TouchableOpacity, Image, Dimensions, ScrollView } from 'react-native';
import { useRef, useState } from 'react';

const windowWidth = Dimensions.get('window').width;
const windowHeight = Dimensions.get('window').height;

export const machenical = () => {

  const scrollRef = useRef(null);
  const [currentSection, setCurrentSection] = useState('Steering'); 

  const scrollToSteering = () => {
    if (scrollRef.current) {
      const y = 0;
      scrollRef.current.scrollTo({ y, animated: true });
    }
    setCurrentSection('Steering'); 
  };
  
  const scrollToSuspension = () => {
    if (scrollRef.current) {
      const y = windowHeight * 0.9;
      scrollRef.current.scrollTo({ y, animated: true });
    }
    setCurrentSection('Suspension'); 
  };
  
  const scrollToFitment = () => {
    if (scrollRef.current) {
      const y = windowHeight * 2.99;
      scrollRef.current.scrollTo({ y, animated: true });
    }
    setCurrentSection('Fitment'); 
  };
  
  
  const scrollToCustomIssue = () => {
    if (scrollRef.current) {
      const y = windowHeight * 6.4;
      scrollRef.current.scrollTo({ y, animated: true });
    }
    setCurrentSection('Fitment'); 
  };
  

  const handleScroll = (event) => {
    const { y } = event.nativeEvent.contentOffset;
    if (y < windowHeight * 0.9) {
      setCurrentSection('Steering');
    } else if (y < windowHeight * 2.97) {
      setCurrentSection('Suspension');
    } else if (y < windowHeight * 6.4) {
      setCurrentSection('Fitment');
    }else {
      setCurrentSection('Custom Issue');
    }
  };


     return (
    <View style={styles.container}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.buttonContainer}>
        <TouchableOpacity
          style={[styles.button, currentSection === 'Steering' ? styles.activeButton : null]}
          onPress={scrollToSteering}>
          <Text style={styles.buttonText}>Steering</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, currentSection === 'Suspension' ? styles.activeButton : null]}
          onPress={scrollToSuspension}>
          <Text style={styles.buttonText}>Suspension</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, currentSection === 'Fitment' ? styles.activeButton : null]}
          onPress={scrollToFitment}>
          <Text style={styles.buttonText}>Fitment</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, currentSection === 'Custom Issue' ? styles.activeButton : null]}
          onPress={scrollToCustomIssue}>
          <Text style={styles.buttonText}>Custom Issue</Text>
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
  <Text style={{ fontSize: windowWidth * 0.07,fontWeight: 'bold', marginHorizontal: windowWidth * 0.29, fontFamily: 'serif', marginTop: windowHeight * 0.01, textAlign: 'center' }}>Steering</Text>
</View>


      <View style={styles.baiscService }>
        <Image source={require('../../../assets/Parts/MechanicalIssue/ESP Module Repair.jpg')} style={[styles.Image, styles.imageWithBorderRadius]} />
  <Text style={[styles.serviceText, { fontSize: 14, fontWeight: 'bold', fontFamily: 'serif' }]}>ESP Module Repair</Text>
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
  <View>
    <Text> Add to cart  </Text>
  </View>
</View>

<View style={styles.baiscService }>
        <Image source={require('../../../assets/Parts/MechanicalIssue/Steering Rack Repair.jpg')} style={[styles.Image, styles.imageWithBorderRadius]} />
  <Text style={[styles.serviceText, { fontSize: 14, fontWeight: 'bold',fontFamily: 'serif' }]}>Steering Rack Repair</Text>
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
  <Text style={{ fontSize: windowWidth * 0.07,fontWeight: 'bold', marginHorizontal: windowWidth * 0.29, fontFamily: 'serif', marginTop: windowHeight * 0.01, textAlign: 'center' }}>Suspension</Text>
</View>


<View style={styles.baiscService }>
        <Image source={require('../../../assets/Parts/MechanicalIssue/Front Shock Absorber Replacement.jpg')} style={[styles.Image, styles.imageWithBorderRadius]} />
  <Text style={[styles.serviceText, { fontSize: 14, fontWeight: 'bold' }]}>Front Shock Absorber Replacement</Text>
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
  <Text style={[styles.serviceText, { fontSize: 14, fontWeight: 'bold' }]}>Rear Shock Absorber Replacement</Text>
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
        <Image source={require('../../../assets/Parts/MechanicalIssue/Suspension Lower Arm.jpg')} style={[styles.Image, styles.imageWithBorderRadius]} />
  <Text style={[styles.serviceText, { fontSize: 14, fontWeight: 'bold' }]}>Suspension Lower Arm{'\n'}Replacement</Text>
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
        <Image source={require('../../../assets/Parts/MechanicalIssue/Link Rod Replacement.jpg')} style={[styles.Image, styles.imageWithBorderRadius]} />
  <Text style={[styles.serviceText, { fontSize: 14, fontWeight: 'bold' }]}>Link Rod Replacement</Text>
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
        <Image source={require('../../../assets/Parts/MechanicalIssue/Tie Rod End Replacement.jpg')} style={[styles.Image, styles.imageWithBorderRadius]} />
  <Text style={[styles.serviceText, { fontSize: 14, fontWeight: 'bold' }]}>Tie Rod End Replacement</Text>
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
        <Image source={require('../../../assets/Parts/MechanicalIssue/Complete Suspension Inspection.jpg')} style={[styles.Image, styles.imageWithBorderRadius]} />
  <Text style={[styles.serviceText, { fontSize: 14, fontWeight: 'bold' }]}>Complete Suspension Inspection</Text>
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
        <Image source={require('../../../assets/Parts/MechanicalIssue/Front Shocker Mount Replacement.jpg')} style={[styles.Image, styles.imageWithBorderRadius]} />
  <Text style={[styles.serviceText, { fontSize: 14, fontWeight: 'bold' }]}>Front Shocker Mount Replacement</Text>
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
        <Image source={require('../../../assets/Parts/MechanicalIssue/Front Axle Repair.jpeg')} style={[styles.Image, styles.imageWithBorderRadius]} />
  <Text style={[styles.serviceText, { fontSize: 14, fontWeight: 'bold' }]}>Front Axle Repair</Text>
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
  <Text style={{ fontSize: windowWidth * 0.06,fontWeight: 'bold', marginHorizontal: windowWidth * 0.29, fontFamily: 'serif', marginTop: windowHeight * 0.01, textAlign: 'center' }}>Fitment</Text>
</View>





<View style={styles.baiscService }>
        <Image source={require('../../../assets/Parts/MechanicalIssue/Silencer Repair.jpg')} style={[styles.Image, styles.imageWithBorderRadius]} />
  <Text style={[styles.serviceText, { fontSize: 14, fontWeight: 'bold' }]}>Silencer Repair</Text>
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
  <Text style={[styles.serviceText, { fontSize: 14, fontWeight: 'bold' }]}>Radiator Replacement</Text>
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
        <Image source={require('../../../assets/Parts/MechanicalIssue/Engine mounting Replacement.jpg')} style={[styles.Image, styles.imageWithBorderRadius]} />
  <Text style={[styles.serviceText, { fontSize: 14, fontWeight: 'bold' }]}>Engine mounting Replacement</Text>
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
        <Image source={require('../../../assets/Parts/MechanicalIssue/Gear Box Mounting Replacement.jpg')} style={[styles.Image, styles.imageWithBorderRadius]} />
  <Text style={[styles.serviceText, { fontSize: 14, fontWeight: 'bold' }]}>Gear Box Mounting Replacement</Text>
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
        <Image source={require('../../../assets/Parts/MechanicalIssue/Fuel pump Replacement.jpg')} style={[styles.Image, styles.imageWithBorderRadius]} />
  <Text style={[styles.serviceText, { fontSize: 14, fontWeight: 'bold' }]}>Fuel pump Replacement</Text>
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
        <Image source={require('../../../assets/Parts/MechanicalIssue/ECM Repair.png')} style={[styles.Image, styles.imageWithBorderRadius]} />
  <Text style={[styles.serviceText, { fontSize: 14, fontWeight: 'bold' }]}>ECM Repair</Text>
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
        <Image source={require('../../../assets/Parts/MechanicalIssue/Radiator Fan Motor Replacement.jpg')} style={[styles.Image, styles.imageWithBorderRadius]} />
  <Text style={[styles.serviceText, { fontSize: 14, fontWeight: 'bold' }]}>Radiator Fan Motor Replacement</Text>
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
        <Image source={require('../../../assets/Parts/MechanicalIssue/Water Pump Replacement.jpeg')} style={[styles.Image, styles.imageWithBorderRadius]} />
  <Text style={[styles.serviceText, { fontSize: 14, fontWeight: 'bold' }]}>Water Pump Replacement</Text>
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
        <Image source={require('../../../assets/Parts/MechanicalIssue/Premium Top Wash.jpg')} style={[styles.Image, styles.imageWithBorderRadius]} />
  <Text style={[styles.serviceText, { fontSize: 14, fontWeight: 'bold' }]}>Premium Top Wash</Text>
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
        <Image source={require('../../../assets/Parts/MechanicalIssue/Car Wash  & Wax.jpg')} style={[styles.Image, styles.imageWithBorderRadius]} />
  <Text style={[styles.serviceText, { fontSize: 14, fontWeight: 'bold' }]}>Car Wash  & Wax</Text>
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
        <Image source={require('../../../assets/Parts/MechanicalIssue/Dickey Shocker Replacement.jpg')} style={[styles.Image, styles.imageWithBorderRadius]} />
  <Text style={[styles.serviceText, { fontSize: 14, fontWeight: 'bold' }]}>Dickey Shocker Replacement</Text>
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
        <Image source={require('../../../assets/Parts/MechanicalIssue/Starter Motor Repair.png')} style={[styles.Image, styles.imageWithBorderRadius]} />
  <Text style={[styles.serviceText, { fontSize: 14, fontWeight: 'bold' }]}>Starter Motor Repair</Text>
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
        <Image source={require('../../../assets/Parts/MechanicalIssue/Mud Flaps.jpg')} style={[styles.Image, styles.imageWithBorderRadius]} />
  <Text style={[styles.serviceText, { fontSize: 14, fontWeight: 'bold' }]}>Mud Flaps</Text>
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
        <Image source={require('../../../assets/Parts/MechanicalIssue/Door Latch Replacement.jpg')} style={[styles.Image, styles.imageWithBorderRadius]} />
  <Text style={[styles.serviceText, { fontSize: 14, fontWeight: 'bold' }]}>Door Latch Replacement</Text>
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
        <Image source={require('../../../assets/Parts/MechanicalIssue/Power Window Repair.jpg')} style={[styles.Image, styles.imageWithBorderRadius]} />
  <Text style={[styles.serviceText, { fontSize: 14, fontWeight: 'bold' }]}>Power Window Repair</Text>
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