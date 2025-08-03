import * as React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Accounts from './components/Accounts';
import Footer from './components/Footer';
import Orders from './components/Orders';
import CreateOrder from './components/CreateOrder';
import { Button } from 'react-native';
import Login from './components/Login';
import ClientOrders from './components/ClientOrders';
import CreateOrderHeader from './components/CreateOrderHeader';
import OrderDetails from './components/OrderDetails';
import OpenedOrders from './components/OpenedOrders';

const Stack = createNativeStackNavigator();

const App = () => {
  
  return (
    <NavigationContainer>
    <Stack.Navigator initialRouteName="Login">
    <Stack.Screen
        name="Login"
        component={Login}
        options={ ({navigation}) =>  ({
          title: 'Login', //Set Header Title
          headerRight: () => (
            <Button  
            onPress={() => navigation.navigate('Accounts',{title:'Welcome Majid Soliman'})}
              title="New Account"
              color="#570987"
              
            />
          ),
          headerStyle: {
            backgroundColor: 'white', //Set Header color
        },
          headerTintColor: 'black', //Set Header text color
          headerTitleStyle: {
            fontWeight: 'bold', //Set Header text style
          },
        })}
      />
  

      <Stack.Screen
        name="CreateOrder"
        component={CreateOrder}
        options={ ({navigation}) =>  ({
          title: 'Create Account', //Set Header Title
          headerRight: () => (
            <Button 
            onPress={() => navigation.navigate('Accounts',{title:'Welcome Majid Soliman'})}
              title="Info"
              color="#570987"
              
            />
          ),
          headerStyle: {
            backgroundColor: 'white', //Set Header color
        },
          headerTintColor: 'black', //Set Header text color
          headerTitleStyle: {
            fontWeight: 'bold', //Set Header text style
          },
        })}
      />
      <Stack.Screen
        name="Accounts"
        component={Accounts}
        options={({navigation}) =>  ({
          title: 'Login', //Set Header Title
          headerRight: () => (
            <Button
            onPress={() => navigation.navigate('Login')}
            title="Login"
            color="#570987"
            />
          ),
          headerStyle: {
            backgroundColor: 'white', //Set Header color
          },
          headerTintColor: 'black', //Set Header text color
          headerTitleStyle: {
            fontWeight: 'bold', //Set Header text style
          },
        })}
      />
       <Stack.Screen
        name="ClientOrders"
        component={ClientOrders}
        options={({navigation}) =>  ({
          title: 'Login', //Set Header Title
          headerRight: () => (
            <Button
            onPress={() => navigation.navigate('Login')}
            title="Login"
            color="#570987"
            />
          ),
          headerStyle: {
            backgroundColor: 'white', //Set Header color
          },
          headerTintColor: 'black', //Set Header text color
          headerTitleStyle: {
            fontWeight: 'bold', //Set Header text style
          },
        })}
      />

<Stack.Screen
        name="CreateOrderHeader"
        component={CreateOrderHeader}
        options={({navigation}) =>  ({
          title: 'New Order', //Set Header Title
          headerRight: () => (
            <Button
            onPress={() => navigation.navigate('ClientOrders',{userName:response.data.userDetails,orders:orList})}
            title="Orders"
            color="#570987"
            />
          ),
          headerStyle: {
            backgroundColor: 'white', //Set Header color
          },
          headerTintColor: 'black', //Set Header text color
          headerTitleStyle: {
            fontWeight: 'bold', //Set Header text style
          },
        })}
      /> 
      <Stack.Screen
        name="OrderDetails"
        component={OrderDetails}
        options={({navigation}) =>  ({
          title: 'Orders', //Set Header Title
       
          headerStyle: {
            backgroundColor: 'white', //Set Header color
          },
          headerTintColor: 'black', //Set Header text color
          headerTitleStyle: {
            fontWeight: 'bold', //Set Header text style
          },
        })}
      />
       <Stack.Screen
        name="OpenedOrders"
        component={OpenedOrders}
        options={({navigation}) =>  ({
          title: 'Opened Orders', //Set Header Title
       
          headerStyle: {
            backgroundColor: 'white', //Set Header color
          },
          headerTintColor: 'black', //Set Header text color
          headerTitleStyle: {
            fontWeight: 'bold', //Set Header text style
          },
        })}
      />

    </Stack.Navigator>
  </NavigationContainer>
  );
};

export default App;
