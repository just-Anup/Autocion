import React, { useEffect } from 'react';
import { View, Text } from 'react-native';

export const Welcome = ({ navigation }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      // Navigate to your main screen after 3 seconds
      navigation.navigate('MainScreen');
    }, 3000);

    // Clear the timer if the component unmounts
    return () => clearTimeout(timer);
  }, [navigation]);

  return (
    <View>
      <Text>Welcome Screen</Text>
      {/* Add your welcome screen UI components here */}
    </View>
  );
};

