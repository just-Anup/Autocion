import { StyleSheet, Text, View, Image } from 'react-native';
import React from 'react';

export const Aboutus = () => {
  return (
    <View style={styles.container}>
      <Image
        source={require('../../../assets/login page/mainlogo2.png')}
        style={styles.image}
      />
      <View style={styles.textContainer}>
        <Text style={styles.text}>
          Welcome to the future of automobile service and care. Our app-based service provides a one-stop solution for all your automobile needs. From automobile Services, Cleaning to road-side assistance at the tap of a button.
        </Text>
      </View>

      <View style={styles.infoContainer}>
        <Text style={styles.infoHeader}>Address</Text>
        <Text style={styles.infoText}>
          H-Apartments, 2nd Floor, Zion Hospital road, House.no: 1329, Jorapukhri, East Dimapur - 797116, Nagaland.
        </Text>
      </View>
      <View style={styles.line}></View>
      <View style={styles.infoContainer}>
        <Text style={styles.infoHeader}>Contact</Text>
        <Text style={styles.infoText}>Phone: 9366030992</Text>
        <Text style={styles.infoText}>Email: info@autocion.com</Text>
        <Text style={styles.infoText}>Website: www.autocion.com</Text>
      </View>

      
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  image: {
    resizeMode: 'contain',
    width: 200,
    height: 200,
  
  },
  textContainer: {
    marginBottom: 20,
  },
  text: {
    fontSize: 16,
    textAlign: 'center',
    fontFamily: 'serif',
  },
  infoContainer: {
    marginBottom: 20,
    width: '100%',
  },
  infoHeader: {
    fontSize: 25,
    fontWeight: 'bold',
    marginBottom: 10,
    fontFamily: 'serif',
  },
  infoText: {
    fontSize: 17,
    fontFamily: 'serif',
  },
  line: {
    borderBottomColor: 'black',
    borderBottomWidth: 1,
    width: '100%',
    marginTop: 20,
  },
});
