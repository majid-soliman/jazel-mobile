import React, { useEffect, useState } from 'react';
import type { PropsWithChildren } from 'react';
import {

  SafeAreaView,
  ScrollView,
  StyleSheet,
 
  TouchableOpacity,
 
  View,
 } from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome';
import Accordion from 'react-native-collapsible/Accordion';

import {Text,TextInput, Button ,Card,Divider, Avatar, Switch, Dialog, Portal, PaperProvider } from "react-native-paper";
import axios from 'axios';
import OrderDetails from './OrderDetails';
import { white } from 'react-native-paper/lib/typescript/styles/themes/v2/colors';
import AntDesign from '@expo/vector-icons/AntDesign';
import { Dropdown } from 'react-native-element-dropdown';


const OpenedOrders = ({route,navigation}) => {

    const [visible, setVisible] = React.useState(false);
    const [name, setName] = React.useState('');
    const showDialog = () => setVisible(true);
    const hideDialog = () => setVisible(false);
    const [fromCountry, setFromCountry] = useState<String>();
    const [toCountry, setToCountry] = useState<String>();
    const [isFocus, setIsFocus] = useState(false);
    const [orders, setOrders] = useState<any[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<boolean>(false);
    const [uc, setUc] = useState([]);
    const {userCountries} = route.params;
    const {userType} = route.params;
    const {userDetails} = route.params;
    const reqMap = {"reqMap":userCountries};
    // const [newCountries,setNewCountries] = useState([]);
    
    console.log(`User type: ${userType}`);
    console.log("User details: "+userDetails.id);

    const searcOrders = async () =>{
     const newCountries = {"reqMap":[{fromCountry:fromCountry,toCountry:toCountry}]};
     try {
      //setUc({reqMap:userCountries});
      const response = await axios.post('http://192.168.193.199:8080/ordersAPI/getOrdersByCountry',newCountries);
      //console.log(response.data.orders);
      console.log("Size: "+response.data.orders);
      setOrders(response.data.orders);
    } catch (error) {
      console.error('Failed to fetch data', error);
      
    }
      
    };

  uc.map((c:any) => console.log(c));
   
    useEffect(() => {
      const fetchOrders = async () => {
    
        try {
          //setUc({reqMap:userCountries});
          const response = await axios.post('http://192.168.193.199:8080/ordersAPI/getOrdersByCountry',reqMap);
          //console.log(response.data.orders);
          console.log("Size: "+response.data.orders);
          setOrders(response.data.orders);
        } catch (error) {
          console.error('Failed to fetch data', error);
          
        }
      };
  
      fetchOrders();
    }, []);
      
    const countries = [
      { label: 'saudi', value: 'saudi'},
      { label: 'oman', value: 'oman'},
      { label: 'sudan', value: 'sudan'},
      { label: 'egypt', value: 'egypt' },
      { label: 'UAE', value: 'UAE'},
    ];
    const LeftContent = (props) => <Avatar.Icon {...props} icon="message-plus" />;
    
const showOrderDetails = (order) =>{
  console.log("Order_ID: "+order.id);
  navigation.navigate('OrderDetails',{orderHeader:order,userType:userType,userDetails:userDetails.id});

}
    {
        var myloop = []; 

        orders.map((order) =>{   myloop.push(
          <TouchableOpacity onPress={() =>showOrderDetails(order)} 
          style={{width:'85%',  borderRadius:20,marginRight:40, marginLeft:30, marginTop:10}}>
          <Card style={{backgroundColor:'white',}}>
              <Card.Content>
                  <Text style={{marginBottom:5}}>Order-ID:    {order.id}</Text>
                  <Text style={{marginBottom:5}}>Name:    {order.name}</Text>
                  <Text style={{marginBottom:5}}>From:    {order.pickupLocatrion}</Text>
                  <Text style={{marginBottom:5}}>To:      {order.toLocation}</Text>
                  <Text style={{marginBottom:5}}>number of items:   {order.numOfItems}</Text>
                  <Text style={{marginBottom:5}}>Total Price:  {order.totalPrice}</Text>
              </Card.Content>
          </Card>
      </TouchableOpacity>

        );});   
        
        
         return (
              
                 <PaperProvider>  
               <View style={{backgroundColor:'#e6e8fa',height:800}}>           
               <Card style={styles.card2}>
                    <Card.Content style={{ backgroundColor:'white',height:'17%'}}>
        <Dropdown
          style={[styles.dropdown1, isFocus && { borderColor: 'blue' }]}
          placeholderStyle={styles.placeholderStyle}
          selectedTextStyle={styles.selectedTextStyle}
          inputSearchStyle={styles.inputSearchStyle}
          iconStyle={styles.iconStyle}
          data={countries}
          search
          maxHeight={300}
          labelField="label"
          valueField="value"
          placeholder={!isFocus ? 'Select From' : '...'}
          searchPlaceholder="Search..."
          value={fromCountry}
          onFocus={() => setIsFocus(true)}
          onBlur={() => setIsFocus(false)}
          onChange={item => {
            setFromCountry(item.value);
            setIsFocus(false);
          }}
          renderLeftIcon={() => (
            <AntDesign
              style={styles.icon}
              color={isFocus ? 'blue' : 'black'}
              name="Safety"
              size={20}
            />
          )}
        />
        
           <Dropdown
          style={[styles.dropdown2, isFocus && { borderColor: 'blue' }]}
          placeholderStyle={styles.placeholderStyle}
          selectedTextStyle={styles.selectedTextStyle}
          inputSearchStyle={styles.inputSearchStyle}
          iconStyle={styles.iconStyle}
          data={countries}
          search
          maxHeight={300}
          labelField="label"
          valueField="value"
          placeholder={!isFocus ? 'Deliver To' : '...'}
          searchPlaceholder="Search..."
          value={toCountry}
          onFocus={() => setIsFocus(true)}
          onBlur={() => setIsFocus(false)}
          onChange={item => {
            setToCountry(item.value);
            setIsFocus(false);
            searcOrders();
          }}
          renderLeftIcon={() => (
            <AntDesign
              style={styles.icon}
              color={isFocus ? 'blue' : 'black'}
              name="Safety"
              size={20}
            />
          )}
        />
                    </Card.Content>
                                        {/* <Card.Actions style={{marginTop:5}}>
  <View style={{  width:'50%'}}> 
  
  <TouchableOpacity style={{backgroundColor:"#570987", borderRadius:20}}>
    <Button textColor="white" style={{width:150}}>Filter</Button></TouchableOpacity>

    </View>
</Card.Actions> */}

                  </Card>
                  
                
                <ScrollView style={{backgroundColor:'#e6e8fa'}}>
                {myloop}
                </ScrollView>
           
                <Portal>
          <Dialog visible={visible} onDismiss={hideDialog} style={{backgroundColor:'white', height:'28%'}}>
            <Dialog.Title>Delete Item</Dialog.Title>
            <Dialog.Content>
              <Text style={{color:'#570987', fontSize:15,marginTop:5}}>Sure to delete item:  ?</Text>
           {/* <TextInput value={name} style={styles.input} onChangeText={n => setName(n)}/> */}
            </Dialog.Content>
            <Dialog.Actions> 
            <Button onPress={hideDialog}>Cancel</Button>
            
            <TouchableOpacity style={{backgroundColor:"#570987", borderRadius:20}}>
            <Button   textColor="white" style={{width:150}}>Delete</Button></TouchableOpacity>
             
            </Dialog.Actions>
          </Dialog>
        </Portal>
        </View>

        </PaperProvider> 
               
              
            );
          }
        }





 


const styles = StyleSheet.create({
    container: {
     flex: 1,
     alignItems: 'center',
     justifyContent: 'center',
     width:'100%',
     backgroundColor: '#F8F8FF',
   },
   container2: {
     flexDirection: 'row',
    // justifyContent: 'space-between',
    alignItems: 'center',
    //  paddingHorizontal: 70,
    //  paddingVertical: 6,
     marginBottom:5,
     backgroundColor:'white'
     
   },
   header: {
    paddingVertical: 5,
    borderBottomWidth: 1,
    borderBottomColor: '#cfcfcf',
    alignItems: 'center',
    height:'8%',
    backgroundColor:'white'
  },
  headerText: {
    fontSize: 20,
    fontWeight: '600',
  },
  dropdown1: {
    height: 50,
    width:'100%',
    borderColor: 'gray',
    borderWidth: 0.5,
    borderRadius: 8,
    paddingHorizontal: 8,
    backgroundColor:'white',
   // marginBottom:5,
    marginVertical: 1,
   
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
   
  },
  dropdown2: {
    height: 50,
    width:'100%',
    borderColor: 'gray',
    borderWidth: 0.5,
    borderRadius: 8,
    paddingHorizontal: 8,
    backgroundColor:'white',
    marginBottom:2,
    //marginVertical: 5,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
   // shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
   
  },
  icon: {
    marginRight: 5,
  },
  placeholderStyle: {
    fontSize: 16,
  },
  selectedTextStyle: {
    fontSize: 16,
  },
  iconStyle: {
    width: 20,
    height: 20,
  },
  inputSearchStyle: {
    height: 40,
    fontSize: 16,
  },
  
   container3: {
     flex: 1,
     height:'20%',
     backgroundColor: 'white',
     alignItems: 'center',
     justifyContent: 'center'
   },
   button: {
     alignItems: 'center',
     backgroundColor: '#DDDDDD',
     padding: 10,
    
   },
   input: { marginVertical: 5, width:'105%',height:45,
   borderRadius: 10, borderTopEndRadius:10,
    borderTopLeftRadius:10,backgroundColor:"#E6E6FA"
    , textShadowColor:"#000" 
   },
    otpText:{marginTop:10,
     marginVertical: 5, width:'105%',height:45,
     borderRadius: 10, borderTopEndRadius:10,
      borderTopLeftRadius:10,backgroundColor:"white", textShadowColor:"#000"
    },
   row: {
     alignItems: "center",
     flexDirection: "row",
     marginVertical: 5,
     justifyContent: "space-between",
     width:'95%',
   },
   card: {
     backgroundColor: '#fff',
     borderRadius: 10,
     padding: 10,
     width:'98%',
     shadowColor: '#000',
     shadowOffset: {
       width: 0,
       height: 2,
     },
     shadowOpacity: 0.25,
     shadowRadius: 3.84,
     elevation: 5,
       marginLeft:3,  
     flexDirection: 'row',
     alignItems: 'center',
   },
   card2: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 3,
    width:'96%',
   // justifyContent: 'space-between',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
    marginLeft:7, 
   marginBottom:2, 
   marginTop:5
   
 //   flexDirection: 'row',
   // alignItems: 'center',
  },
   cardImage: {
     width: 80,
     height: 70,
     borderRadius: 40,
     marginRight: 20,
   },
   cardContent: {
     flex: 1,
     paddingTop:20,
     width:'95%',
     alignItems:'center',
        },
   cardTitle: {
     fontSize: 18,
     fontWeight:900
     
     
   },
   cardDescription: {
     fontSize: 16,
     lineHeight: 24,
   },
   footer: {
     backgroundColor: "black",
          
   },
    centeredView: {
   flex: 1,
   justifyContent: 'center',
   alignItems: 'center',
   marginTop: 22,
 },

 dialog:{
   height:250,
 },
 modalView: {
   margin: 20,
   backgroundColor: 'white',
   borderRadius: 20,
   padding: 35,
   alignItems: 'center',
   shadowColor: '#000',
   shadowOffset: {
     width: 0,
     height: 2,
   },
   shadowOpacity: 0.25,
   shadowRadius: 4,
   elevation: 5,
 },
 modelButton: {
   borderRadius: 20,
   padding: 10,
   elevation: 2,
 },
 buttonOpen: {
   backgroundColor: '#F194FF',
 },
 buttonClose: {
   backgroundColor: '#2196F3',
 },
 textStyle: {
   color: 'white',
   fontWeight: 'bold',
   textAlign: 'center',
 },
 modalText: {
   marginBottom: 15,
   textAlign: 'center',
 },
 selected: {
   backgroundColor: '#570987', // Change to the color you desire when selected
 },
 nonselected: {
   backgroundColor: '#white', 
   
   borderColor:'#570987'
 },
 buttonText: {
   textAlign: 'center',
   color: 'black',
 },
 selectedText: {
   color: 'white', // Change to white when selected
 },
 nonselectedText: {
   color:'#570987', // Change to white when selected
 },
 scrollView: {
  width:'98%',
  alignContent:'center',
  backgroundColor: '#F8F8FF',
  
    marginTop:100,
  
  //  maxHeight:'75%'
  },
 });

export default OpenedOrders;