import { StyleSheet, Text, View, Image, TouchableOpacity } from 'react-native'
import React, { useRef,useEffect, useState } from 'react'
import { TextInput } from 'react-native-gesture-handler'

export const Input = () => {
  const et1 = useRef();
  const et2 = useRef();
  const et3 = useRef();
  const et4 = useRef();
  const et5 = useRef();
  const et6 = useRef();
  const [count, setCount]=useState(60);
  useEffect(() => {
    const Interval =setInterval(()=>{
      if (count==0) {
        clearInterval(Interval)
      }
      else{
        setCount(count - 1);
      }
    }, 1000);
    return () =>{ clearInterval(Interval);}
  },[count]);
  return (
    <View style={styles.container}>
      <Image
        source={require('./../../assets/login page/mainlogo.png')}
        style={styles.image}
      />
      <Text style={styles.text}>We have send a 4-digit OTP on </Text>
      <Text style={styles.text1}>Enter the OTP to Verify Your Number</Text>
      <View style={styles.otpview}>

        <TextInput ref={et1}
          style={styles.inputview}
          keyboardType='number-pad'
          maxLength={1}
          onChangeText={txt => {
            if (txt.length == 1) {
              et2.current.focus();
            }
          }}
        />

        <TextInput ref={et2}
          style={styles.inputview}
          keyboardType='number-pad'
          maxLength={1}
          onChangeText={txt => {
            if (txt.length == 1) {
              et3.current.focus();
            }
            else if (txt.length <= 1) {
              et1.current.focus();
            }
          }}
        />

        <TextInput ref={et3}
          style={styles.inputview}
          keyboardType='number-pad'
          maxLength={1}
          onChangeText={txt => {
            if (txt.length == 1) {
              et4.current.focus();
            }
            else if (txt.length <= 1) {
              et2.current.focus();
            }
          }}
        />
        <TextInput ref={et4}
          style={styles.inputview}
          keyboardType='number-pad'
          maxLength={1}
          onChangeText={txt => {
            if (txt.length == 1) {
              et5.current.focus();
            }
            else if (txt.length <= 1) {
              et3.current.focus();
            }
          }}
        />

        <TextInput ref={et5}
          style={styles.inputview}
          keyboardType='number-pad'
          maxLength={1}
          onChangeText={txt => {
            if (txt.length == 1) {
              et6.current.focus();
            }
            else if (txt.length <= 1) {
              et4.current.focus();
            }
          }}
        />

        <TextInput ref={et6}
          style={styles.inputview}
          keyboardType='number-pad'
          maxLength={1}
          onChangeText={txt => {
            if (txt.length == 1) {
              et6.current.focus();
            }
            else if (txt.length <= 1) {
              et5.current.focus();
            }

          }}
        />
      </View>

      <View style={styles.resendOtp}>
        <Text style={styles.text4} onPress={()=>setCount(60)}>Resend OTP</Text>
        <Text style={styles.text4}>{count+" s"}</Text>
        </View>
      <TouchableOpacity style={styles.verifyOtp}>
        <Text style={styles.text3} >Continue</Text>
      </TouchableOpacity>
    </View>
  )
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
  inputview: {
    width: 50,
    height: 50,
    marginLeft: 10,
    color: "white",
    borderWidth: 1,
    borderRadius: 10,
    borderColor: "white",
    textAlign: "center",
    fontWeight: "bold",
  },
  otpview: {
    width: "100%",
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 100,
  },
  text: {
    color: "white",
    fontSize: 20,
    marginTop: "50%",
    alignSelf: "center",
  },
  text1: {
    color: "white",
    fontSize: 20,
    marginTop: "20%",
    alignSelf: "center",
  },
  text3:{
    textAlign:"center",
    justifyContent:"center",
    color:"white",
    fontSize:20,
    paddingTop:12,
  },
  text4:{
    textAlign:"center",
    justifyContent:"center",
    color:"white",
    paddingLeft:12,
  },

  verifyOtp:{
    width:300,
    backgroundColor:"#00B7DE",
    height:55,
    borderRadius:15,
    alignSelf:"center",
    marginTop:50,
     alignItems:"center",
  },
  resendOtp:{
    color:"white",
  },
  resendOtp:{
    flexDirection:"row",
    alignSelf:"center",
    marginTop:30,
    color:"white",
  }

})