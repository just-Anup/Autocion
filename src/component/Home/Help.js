import Checkbox from 'expo-checkbox';
import { StyleSheet, Text, View, Image, TouchableOpacity, Alert, } from 'react-native'
import React, { useState } from 'react'
import { TextInput } from 'react-native-gesture-handler'




 const Help = ({navigation}) => {

const [name, setName] = useState("")
const [number, setNumber] = useState("")
const [address, setAddress] = useState("")
const [message, setMessage] = useState("")
const [agree, setAgree] = useState(false)



const Submit = () => {
if (!name && !number && !address && !message) {
  Alert.alert("Please fill all the fields");
}else{
  Alert.alert(`Thank you ${name} `),
  navigation.navigate("Home")
}
}
  return (
    <View style={styles.container}>
      <Image
        source={require('../../../assets/login page/mainlogo2.png')}
        style={styles.image}
      />
      <View style={styles.inputcontainer}>
        <Text style={styles.text1}>Enter your Name</Text>
        <TextInput
          style={styles.input}
          placeholder='Enter your Name'
        value={ name}
        onChange={(name)=> setName(name)}
        />

      </View>

      <View style={styles.inputcontainer}>
        <Text style={styles.text1}>Enter your Phone Number</Text>
        <TextInput
          style={styles.input}
          placeholder='Enter your Phone Number'
        value={number}
        keyboardType='number-pad'
        onChange={(number)=> setNumber(number)}
        />

      </View>

      <View style={styles.inputcontainer}>
        <Text style={styles.text1}>Enter your Address</Text>
        <TextInput
          style={styles.input}
          placeholder='Enter your Address'
        value={ address}
        onChange={(address)=> setAddress(address)}
        />

      </View>

      <View style={styles.inputcontainer}>
        <Text style={styles.text1}>How Can We Help You?</Text>
        <TextInput
          style={styles.input}
          placeholder='Tell us Your Problem'
          value={message}
          onChange={(message)=> setMessage(message)}
          numberOfLines={5}
          multiline={true}
        />
       </View>


      <View style={styles.section}>
        <Checkbox
          style={styles.checkbox}
          value={agree}
          onValueChange={setAgree}
          color={agree ? 'green' : undefined}
        />
        <Text style={styles.text2}>I agree to the terms and conditions</Text>
</View>
<TouchableOpacity style={[styles.button, {backgroundColor: agree ? '#00B7DE':'gray'}]}
 disabled={!agree}
  onPress={Submit}>

  <Text style={styles.text2}>Submit</Text>
</TouchableOpacity>

</View>

 

  )
}
export default Help
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    height: '100%',
  },

  image: {
    resizeMode: 'contain',
    position: 'absolute',
    left: "20%",
    bottom: "80%",
    width: 200,
    height: 200,
  },

  inputcontainer: {
    position: "relative",
    top: "15%",
    marginTop: 30,
  },
  text1: {
marginLeft: 50,
    fontWeight: 'bold',
  },
  input: {
    borderWidth: 1,
    borderRadius: 10,
    borderColor: "gray",
    width: 300,
    marginLeft: 50,
    marginTop: 10,
    padding: 10,
  },
text2:{
  fontSize:15,
 color:'black',
 fontWeight:'bold',
},
  button: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 300,
    height: 50,
    backgroundColor: '#DDDDDD',
    padding: 10,
    borderRadius: 10,
    marginTop: 20,
    marginLeft: 50,
 
  },
  section:{
   display:'flex',
    flexDirection:'row',
    marginLeft:50,
    marginTop:"33%",
    gap:10,
  }

})