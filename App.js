import 'react-native-gesture-handler';
import {Text} from 'react-native'
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import React from 'react';
import Login from './src/component/Login';
import Detail from './src/component/detail';
import { CarSelect } from './src/component/CarSelect';
import { Input } from './src/component/Input';
import { Home } from './src/component/Home/home';
import { Service } from './src/component/Home/Service';
import Help from './src/component/Home/Help';
import { Account } from './src/component/Home/Account';
import { Welcome } from './src/component/Welcome';
import { Aboutus } from './src/component/Home/Aboutus';
import { machenical } from './src/component/services/machenical';
import { ACservice } from './src/component/services/ACservice';
import { Dentail } from './src/component/services/Dentail';
import {cleaning} from './src/component/services/cleaning';
import {Clutch} from './src/component/services/Clutch';
import {Battery} from './src/component/services/Battary';
import {TyerWheel} from './src/component/services/TyerWheel';
import { Periodic } from './src/component/services/periodic';
import { TouchableOpacity, View } from 'react-native';
import { AntDesign } from '@expo/vector-icons';
import Ionicons from '@expo/vector-icons/Ionicons';
import { Provider } from 'react-redux';
import store from './src/component/redux/store';
import { AddToCart } from './src/component/AddToCart';
const Stack = createStackNavigator();

import { enableScreens } from 'react-native-screens';

enableScreens(false); // ⛔ disables optimization but helps debug


export default function App() {
  return (

  
<Provider store={store}>

    <NavigationContainer>
      <Stack.Navigator initialRouteName='Home'>
        
      <Stack.Screen
          name='Login'
          component={Login}
          options={{ headerShown: false }}
        />


        <Stack.Screen
          name='Welcome'
          component={Welcome}
          options={{ headerShown: false }}
        />
<Stack.Screen
  name='Input'
  component={Input}
  options={{ headerShown: false }}
/>

<Stack.Screen
          name='detail'
          component={Detail}
          options={{ headerShown: false }}
        />
<Stack.Screen
  name='Select your car'
  component={CarSelect}
/>
        <Stack.Screen
          name='Home'
          component={Home}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name='Help'
          component={Help}

        />
        <Stack.Screen
          name='Service'
          component={Service}

        />
        <Stack.Screen
          name='Account'
          component={Account}

        />
        <Stack.Screen
          name='Aboutus'
          component={Aboutus}
        />

<Stack.Screen
name='Add to cart'
component={AddToCart}
/>

        <Stack.Screen 
        name='periodic services' 
     component={Periodic}
     options={({ navigation }) => ({

      headerRight: () => (
        <View style={{ flexDirection: 'row' }}>
          <TouchableOpacity style={{marginRight:30}} onPress={() => navigation.navigate('Search')}>
        <AntDesign
          name="search1" size={24} color="black" 
        />
      </TouchableOpacity>
      <TouchableOpacity onPress={() => navigation.navigate('Add to cart')}>
      <Text style={{marginRight:30}}><Ionicons name="cart-outline" size={24} color="black" /></Text>
      </TouchableOpacity>
        </View>
      ),
     })}
     
        />

      
          <Stack.Screen
          name='mechanical services'
          component={machenical}
        />
          <Stack.Screen
          name='AC Service & Repair'
          component={ACservice}
        />
          <Stack.Screen
          name='Denting & Painting'
          component={Dentail}
        />
          <Stack.Screen
          name='Cleaning & Detailing'
          component={cleaning}
        />
          <Stack.Screen
          name='Clutch  & Fitment'
          component={Clutch}
        />
          <Stack.Screen
          name='Battery'
          component={Battery}
        />
          <Stack.Screen
          name='Tyer &  Wheel Care'
          component={TyerWheel}
        />
       

      </Stack.Navigator>
    </NavigationContainer>
    </Provider>
  );
}
