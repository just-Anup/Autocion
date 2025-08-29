import { StyleSheet, Text, View, Image, TouchableOpacity, Alert } from 'react-native';
import React from 'react';

export const Account = ({ navigation }) => {

  const handleLogout = () => {
    // Perform logout actions here, such as clearing user data or resetting authentication state
    // After logout actions, navigate to the login page
    navigation.navigate('Login'); // Replace 'Login' with the name of your login screen
  };

  return (
    <View style={styles.container}>
      <Text style={{marginHorizontal:20,fontSize:20, fontWeight:'bold'}}>Hello Customer</Text>
      <Text style={{marginHorizontal:20}}>+91 9863109273</Text>

      <View style={styles.imageContainer}>
        <TouchableOpacity style={styles.myOrder}>
          <Image source={require('../../../assets/bottom icon/my order.png')} style={styles.image}/>
          <Text>My Orders</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.HelpSupport}>
          <Image source={require('../../../assets/bottom icon/help and support.jpg')} style={styles.image}/>
          <Text>Help & Support</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={styles.profile}>
        <Text style={styles.Text1}>Profile</Text>
        <Image source={require('../../../assets/bottom icon/Arrow.png')} style={[styles.arrow, { transform: [{ rotate: '270deg' }] }]}/>
      </TouchableOpacity>

      <TouchableOpacity style={styles.Setpreference}>
        <Text style={styles.Text1}>Set Preference</Text>
        <Image source={require('../../../assets/bottom icon/Arrow.png')} style={[styles.arrow, { transform: [{ rotate: '270deg' }] }]}/>
      </TouchableOpacity>

      <TouchableOpacity style={styles.AppNotifiaction}>
        <Text style={styles.Text1}>App Notification</Text>
        <Image source={require('../../../assets/bottom icon/Arrow.png')} style={[styles.arrow, { transform: [{ rotate: '270deg' }] }]}/>
      </TouchableOpacity>

      <TouchableOpacity style={styles.MyCar}>
        <Text style={styles.Text1}>My car</Text>
        <Image source={require('../../../assets/bottom icon/Arrow.png')}  style={[styles.arrow, { transform: [{ rotate: '270deg' }] }]}/>
      </TouchableOpacity>

      <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
        <Text style={styles.logoutButtonText}>Logout</Text>
      </TouchableOpacity>

    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    height: '100%',
  },

  imageContainer: {
    flexDirection: 'row',
    marginTop: 20,
  },

  image: {
    width: 50,
    height: 50, 
  },

  myOrder: {
    marginHorizontal: "15%",
  },

  HelpSupport: {
    marginHorizontal: "20%",
  },

  Text1:{
    fontSize: 20,
    marginTop: 40,
    fontFamily: 'serif'
  },

  profile:{
    marginHorizontal: 20,
    marginTop: 30,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  Setpreference:{
    marginHorizontal: 20,
    marginTop: 30,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  AppNotifiaction:{
    marginHorizontal: 20,
    marginTop: 30,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  MyCar:{
    marginHorizontal: 20,
    marginTop: 30,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  arrow: {
    width: 40,
    height: 40,
    marginTop: 50,
  },

  logoutButton: {
    backgroundColor: 'red',
    padding: 10,
    marginHorizontal: 20,
    marginTop: 30,
    alignItems: 'center',
  },

  logoutButtonText: {
    color: '#fff',
    fontSize: 18,
  },
});
