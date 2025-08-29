import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Image, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';

export default function Detail({ route }) {
  const [uid, setUid] = useState(null);
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [gender, setGender] = useState("");
  const navigation = useNavigation();

  const saveDetails = async () => {
    try {
      await firestore().collection("users").doc(uid).set({
        name: name,
        dob: dob,
        gender: gender
      });
      navigation.navigate("Dashboard");
    } catch (error) {
      console.log("error saving details", error);
    }
  };


const navigateCarSelect = () => {
  navigation.navigate('Select your car', { address });
};

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={styles.container}
    >
      <ScrollView>
        <View>
          <Image
            source={require('./../../assets/login page/mainlogo.png')}
            style={styles.image}
          />

          <Text style={styles.text}>Enter your details</Text>
          <TextInput
            placeholder='Enter your name'
            placeholderTextColor={"#fff"}
            value={name}
            onChangeText={text => setName(text)}
            style={styles.Textinput}
          />
          <TextInput
            placeholder='Enter your address'
            placeholderTextColor={"#fff"}
            value={address}
            onChangeText={text => setAddress(text)}
            style={styles.Textinput}
          />
          <TextInput
            placeholder='Enter your gender'
            placeholderTextColor={"#fff"}
            value={gender}
            onChangeText={text => setGender(text)}
            style={styles.Textinput}
          />
          <TouchableOpacity style={styles.saveDetails} onPress={() => { saveDetails(); navigateCarSelect() }}>
            <Text style={styles.save}>Save Details</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000000",
 justifyContent: 'center',
 alignItems: 'center',
  },
  scrollContainer: {
    alignItems: "center",
    paddingBottom: 20,
  },
  image: {
    height: 200,
    width: 400,
    resizeMode: 'contain',
    marginTop: 70,
  },
  text: {
    position: "relative",
    left: 100,
    top:-30,
    color: "white",
    fontSize: 23,
    fontWeight: 'bold',
    marginTop: 20,
  },
  Textinput: {
    position: "relative",
    left: 49,
    color: "white",
    width: 300,
    height: 50,
    textAlign: "center",
    borderWidth: 2,
    borderRadius: 30,
    borderColor: "#ccc",
    fontSize: 20,
    marginVertical: 10,
  },
  saveDetails: {
    width: 200,
    height: 50,
    backgroundColor: '#00B7DE',
    borderWidth: 2,
    borderRadius: 30,
    fontSize: 20,
    marginTop: 20,
    justifyContent: 'center',
    alignItems: 'center',
    position: "relative",
    left: 100,
  },
  save: {
    color: "white",
    fontSize: 20,
  }
});
