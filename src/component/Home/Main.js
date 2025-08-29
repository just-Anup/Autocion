import { StyleSheet, Text, View, ScrollView } from 'react-native';
import React from 'react';
import { useNavigation } from '@react-navigation/native';
import { TouchableOpacity } from 'react-native-gesture-handler';
import LottieView from 'lottie-react-native';

const Main = () => {
    const navigation = useNavigation();
    
    return (
        <ScrollView contentContainerStyle={styles.scrollViewContainer}>
            <TouchableIcon text="Home" navigationDestination="Home" icon={require('../../../assets/bottom icon/Home.json')} />
            <TouchableIcon text="Help" navigationDestination="Help" icon={require('../../../assets/bottom icon/Animation - 1710513810806.json')} />
            <TouchableIcon text="About Us" navigationDestination="Aboutus" icon={require('../../../assets/bottom icon/Animation - 1710515104049.json')} />
            <TouchableIcon text="Account" navigationDestination="Account" icon={require('../../../assets/bottom icon/Animation - 1710515172301.json')} />
        </ScrollView>
    );
}

const TouchableIcon = ({ text, navigationDestination, icon }) => {
    const navigation = useNavigation();
    
    return (
        <TouchableOpacity style={styles.button} onPress={() => navigation.navigate(navigationDestination)}>
            <View style={styles.iconContainer}>
                <LottieView
                    style={styles.icon}
                    source={icon}
                    autoPlay
                    loop
                />
                <Text style={styles.text}>{text}</Text>
            </View>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    scrollViewContainer: {
        flexDirection: 'row',
        justifyContent: 'space-evenly',
 
    },
    button: {
        alignItems: 'center',
    },
    iconContainer: {
        alignItems: 'center',
    },
    icon: {
        width: 50,
        height: 40,
        backgroundColor: 'transparent',
    },
    text: {
        fontWeight: 'bold',
        marginTop: 8, // Adjust as needed
    }
});

export default Main;
