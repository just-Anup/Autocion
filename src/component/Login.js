import { useNavigation } from '@react-navigation/native';
import React, { useEffect, useState, useRef } from 'react';
import { StyleSheet,Text,Image,View,StatusBar,TouchableOpacity,TextInput,Alert,} from 'react-native';
import { FirebaseRecaptchaVerifierModal } from 'expo-firebase-recaptcha'
import { firebaseConfig } from '../../config';
import firebase from 'firebase/compat/app';

export default function Login() {
  const [code, setCode] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [verificationId, setVerificationId] = useState(null);
  const recaptchaVerifier = useRef(null);
  const navigation = useNavigation();

  const [recaptchaFilled, setRecaptchaFilled] = useState(false);


const sendVerificationCode = () => {
  const phoneProvider = new firebase.auth.PhoneAuthProvider();
  phoneProvider
    .verifyPhoneNumber(phoneNumber, recaptchaVerifier.current)
    .then(setVerificationId)
 setPhoneNumber("");
}

const confirmCode = () => {
  const credential = firebase.auth.PhoneAuthProvider.credential(
    verificationId,
    code
  )
  firebase.auth().signInWithCredential(credential)
    .then(()=>{
      setCode("");
    })
    .catch((error)=>{
      Alert.alert(error.message);
    })
    Alert.alert("Login Successfull");
  }

 
  return (
    <View style={styles.container}>
    <FirebaseRecaptchaVerifierModal
  ref={recaptchaVerifier}
  firebaseConfig={firebaseConfig}
  onVerify={() => setRecaptchaFilled(true)}
/>

      <Image
        source={require('./../../assets/login page/mainlogo.png')}
        style={styles.image}
      />
      <Text style={[styles.text1, { fontSize: 25 }]}>
        Smart Car Care solution
      </Text>
      <StatusBar barStyle="light-content" />
      <Text style={styles.text2}>250+ Services across Nagaland </Text>
      
          <Text style={styles.text3}>Login Via</Text>
          <View style={styles.inputWrapper}>
            <Image
              source={require('./../../assets/login page/india flag.png')}
              style={styles.icon}
            />
            <TextInput
              style={styles.numInput}
              placeholder="Enter Your Number"
              value={phoneNumber}
              keyboardType="phone-pad"
              onChangeText={setPhoneNumber}
            />
          </View>
          <View style={styles.getotp}>

          <TouchableOpacity
 onPress={() => {
  sendVerificationCode(); 


  if (recaptchaFilled) {
 navigation.navigate('Input');
  } else {
    // Show an error alert if recaptchaFilled is false
    Alert.alert('Error', 'Please fill the reCAPTCHA first.');
  }
}}

>
  <Text style={{ color: 'white', fontSize: 17 }}> Get OTP</Text>
</TouchableOpacity>

          </View>

          <View style={[styles.line, styles.line3]} />
          <Text style={styles.or}>OR</Text>
          <View style={[styles.line, styles.line2]} />
          <View style={styles.social}>
            <View>
              <Image
                source={require('./../../assets/login page/whatsapp.jpg')}
                style={[styles.socialIcon, styles.whatsapp]}
              />
              <TouchableOpacity disabled={true}>
                <Text style={styles.text4}> WHATSAPP </Text>
              </TouchableOpacity>
            </View>
            <Image
              source={require('./../../assets/login page/facebook.png')}
              style={[styles.socialIcon, styles.facebook]}
            />
            <TouchableOpacity disabled={true}>
              <Text style={styles.text5}> FACEBOOK </Text>
            </TouchableOpacity>
          </View>
       </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#202020",
  },
  image: {
    height: 200,
    width: 400,
    resizeMode: 'contain',
    position: 'absolute',
    top: 40,
    left: 12,
  },
  text1: {
    color: 'white',
    fontWeight: '300',
    position: 'absolute',
    top: 200,
    left: 68,
  },
  text2: {
    marginTop: 247,
    marginHorizontal: 105,
    color: 'white',
    fontWeight: '100',
  },
  text3: {
    fontSize: 26,
    marginTop: 20,
    color: 'white',
    textAlign: 'center',
  },
  text4: {
    position: 'relative',
    left: 17,
    top: 140,
    fontSize: 13,
    padding: 10,
    height: 38,
    backgroundColor: 'white',
    textAlign: 'center',
    borderRadius: 10,
    width: 150,
  },
  text5: {
    position: 'relative',
    top: 102,
    left: 198,
    fontSize: 13,
    padding: 10,
    height: 38,
    backgroundColor: 'white',
    textAlign: 'center',
    borderRadius: 10,
    width: 150,
  },
  numInput: {
    height: 44,
    backgroundColor: 'white',
    color: 'black',
    fontSize: 16,
    padding: 10,
    marginTop: 18,
    marginLeft: 20,
    borderRadius: 50,
    textAlign: 'center',
    width: 329,
  },
  inputWrapper: {
    position: 'relative',
    left: 24,
    flexDirection: 'row',
    alignItems: 'center',
  },
  icon: {
    position: 'absolute',
    left: 43,
    top: '49%',
    width: 20,
    height: 20,
    resizeMode: 'contain',
    zIndex: 1,
  },
  getotp: {
    padding: 10,
    height: 44,
    backgroundColor: '#00B7DE',
    borderRadius: 53,
    width: 273,
    alignItems: 'center',
    marginTop: 29,
    marginHorizontal: '18%',
  },
  line: {
    height: 1,
    position: 'relative',
    top: 100,
    width: '40%',
    backgroundColor: 'white',
  },
  line2: {
    position: 'relative',
    left: 228,
  },
  line3: {
    position: 'relative',
    left: 17,
  },
  or: {
    color: 'white',
    position: 'absolute',
    top: 543,
    left: 190,
    fontSize: 20,
  },
  socialIcon: {
    justifyContent: 'space-between',
    width: 20,
    height: 20,
    resizeMode: 'contain',
  },
  whatsapp: {
    position: 'absolute',
    top: 150,
    left: 25,
    zIndex: 1,
  },
  facebook: {
    position: 'absolute',
    top: 150,
    left: 205,
    zIndex: 1,
  },
  social: {
    flexWrap: 'wrap',
    marginLeft: 23,
  },
  otpView: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 20,
  },
  inputView: {
    width: 40,
    height: 50,
    fontSize: 20,
    textAlign: 'center',
    borderWidth: 2,
    borderRadius: 10,
    borderColor: '#ccc',
    margin: 5,
  },
  resend: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 20,
  },
  verifyOtp: {
    backgroundColor: '#00B7DE',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 20,
  },
  textBtn: {
    color: 'white',
    fontSize: 20,
  },
  edit: {
    color: 'white',
  },
  phoneNumber: {
    color: 'white',
  },
});
