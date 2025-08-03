import React, { useEffect, useState } from 'react';
import { StyleSheet, View , TouchableOpacity, Alert, Modal, Pressable, FlatList, ScrollView, SafeAreaView} from "react-native";
import {Text, Button, TextInput, Card,Divider, Avatar, Switch, DataTable, IconButton, Dialog, Portal, Provider, PaperProvider } from "react-native-paper";
import { black, blue100, lightBlue100 } from "react-native-paper/lib/typescript/styles/themes/v2/colors";
import axios from "axios";
import SectionedMultiSelect from 'react-native-sectioned-multi-select';
import { MaterialIcons as Icon } from '@expo/vector-icons';
import { setStatusBarBackgroundColor } from "expo-status-bar";
import AddItem, { IItem } from "./AddItem";
import Item from "./Item";

import StickyHeaderFlatlist from 'react-native-sticky-header-flatlist';
import { Colors } from "react-native/Libraries/NewAppScreen";
import { format } from "date-fns";



const data = [
    { id: 1, name: 'John', username: 'john_doe' },
    { id: 2, name: 'Jane', username: 'jane_smith' },
    { id: 3, name: 'Bob', username: 'bob_jones' },
    { id: 4, name: 'Alice', username: 'alice_wonderland' },
    { id: 5, name: 'Charlie', username: 'charlie_brown' },
    { id: 6, name: 'David', username: 'david_smith' },
    { id: 7, name: 'Emma', username: 'emma_jones' },
    { id: 8, name: 'Frank', username: 'frank_white' },
    { id: 9, name: 'Grace', username: 'grace_miller' },
    { id: 10, name: 'Henry', username: 'henry_jackson' },
    { id: 11, name: 'Ivy', username: 'ivy_robinson' },
    { id: 12, name: 'Jack', username: 'jack_morris' },
    { id: 13, name: 'Kate', username: 'kate_anderson' },
    { id: 14, name: 'Liam', username: 'liam_carter' },
    { id: 15, name: 'Mia', username: 'mia_taylor' },
    { id: 16, name: 'Mia', username: 'mia_taylor' },
  ];



function OrderDetails({route,navigation}): JSX.Element {
 
    const LeftContent = (props) => <Avatar.Icon {...props} icon="message-plus" />;
 
 const {orderHeader} = route.params;   
 const [orderDetails,setOrerDetails] = useState([]);

 const [visible, setVisible] = React.useState(false);
 const [name, setName] = React.useState('');
 const showDialog = () => setVisible(true);
 const hideDialog = () => setVisible(false);
 const [itemId,setItemId] = useState('');
 const {userType} = route.params;
 const{userDetails} = route.params;
 
 console.log(`User type: ${userType}`);


 useEffect(() => {
  const fetchOrders = async () => {
   
    const req = {orderId:orderHeader.id}
    try {
      const response = await axios.post('http://192.168.193.199:8080/ordersAPI/getOrderDetails',req);
      setOrerDetails(response.data.orderDetails);
      console.log(response.data.orderDetails);
    } catch (error) {
      console.error('Failed to fetch data', error);
      
    }
   
  };

  fetchOrders();
}, []);



 const renderItem = ({ item }) => (
    <View style={styles.card}>
      <Text>Name: {item.name}</Text>
      <Text>Username: {item.username}</Text>
    </View>
  );
  
  
  

  const deleteItem =  async (id:number)=>{
    const reqData= {
      itemId:id,
    }
    const response  = await axios.post("http://192.168.193.199:8080/ordersAPI/deleteRecord",reqData);
    console.log("After deleting: "+orderDetails);
    setVisible(false);
    
  
 // console.log(response.data);
  }
  
  const takeOrder = async (orderHeader) =>{
    const reqData = {
      orderId:orderHeader.id,
      userId:userDetails,
    }
    const response = await axios.post("http://192.168.193.199:8080/ordersAPI/takeOrder",reqData);
    console.log("Orer Header: "+response.data.orderId);
  }

 const ItemSeparatorView = () => {
    return (
      // Flat List Item Separator
      <View
        style={{
          height: 0.5,
          width: '100%',
          backgroundColor: '#C8C8C8',
        }}
      />
    );
  };
 
 console.log("Order header");
 console.log({orderDetails});

   
return (
    <PaperProvider>      
    <ScrollView style={styles.scrollView}>  
      <Card style={{backgroundColor:'white',width:'92%',marginRight:10,marginLeft:10,marginTop:10, marginBottom:5}}>
    <Card.Title  title="Delivering details" left={LeftContent}/> 
    <Divider/>
        <Card.Content style={{width:'100%',marginLeft:5}}>
            <View style={{marginTop:3}}>
            <Text style={{marginBottom:10, fontWeight:'bold',fontSize:16}}>Name:     {orderHeader.name}</Text>
            <Divider style={{marginBottom:10}}/>
            <Text style={{marginBottom:10, fontWeight:'bold',fontSize:16}}>Phone:    {orderHeader.phone}</Text>
            <Divider style={{marginBottom:10}}/>
            <Text style={{marginBottom:10, fontWeight:'bold',fontSize:16}}>Email:    {orderHeader.email}</Text>
            <Divider style={{marginBottom:10}}/>
            <Text style={{marginBottom:10, fontWeight:'bold',fontSize:16}}>From:     {orderHeader.pickupLocatrion}</Text>
            <Divider style={{marginBottom:10}}/>
            <Text style={{marginBottom:10, fontWeight:'bold',fontSize:16}}>To:       {orderHeader.toLocation}</Text>
            <Divider style={{marginBottom:10}}/>
            <Text style={{marginBottom:10, fontWeight:'bold',fontSize:16}}>Created On:    {orderHeader.creatdOn}</Text>
            </View>
         </Card.Content>
     {userType == 'client'?
         <Card.Actions>
         <TouchableOpacity style={{backgroundColor:"#570987", borderRadius:20, marginBottom:10}}>
           <Button textColor="white" style={{width:150}}>Adjust Details</Button></TouchableOpacity>
       </Card.Actions>
       :null}
</Card>


 <Card style={{backgroundColor:'white',width:'92%',marginRight:10,marginLeft:10,marginTop:10,marginBottom:20}}>
    <Card.Title  title="Order Items" left={LeftContent}/> 
    <Divider/>
        <Card.Content style={{width:'100%',marginLeft:5}}>
            <DataTable style={{width:'100%'}}>
                <DataTable.Header style={{backgroundColor:'#E6E6FA'}} >
                  
                    <DataTable.Title >
                        ID 
                    </DataTable.Title>
                    <DataTable.Title >
                        Item
                    </DataTable.Title>
                    <DataTable.Title >
                        Price
                    </DataTable.Title>
                    <DataTable.Title >
                        Quantity
                    </DataTable.Title> 
                  {userType == 'client' ?
                    <DataTable.Title style={{marginLeft:10}}>
                    ''
          </DataTable.Title>
          :null
                  }  
                </DataTable.Header>
               
                              {orderDetails.map((k,v)=> (
                    <DataTable.Row key={v}>
                        
                        <DataTable.Cell>{k.id}</DataTable.Cell>
                        <DataTable.Cell>{k.productName}</DataTable.Cell>
                        <DataTable.Cell >{k.price}</DataTable.Cell>
                        <DataTable.Cell >    {k.quantity}</DataTable.Cell>
                      {userType == 'client'?   
                        <DataTable.Cell><IconButton icon="delete" size={20}   color={Colors.red500} onPress={() =>{
                          setItemId(k.id);
                          setVisible(true);}}>Del</IconButton></DataTable.Cell>
                           :null
                        }
                    </DataTable.Row>
                ) )}
              
            </DataTable>
            {/* <View style={{marginTop:3}}>
            <Text>{orderDetails[0].price}</Text>
            {orderDetails.map((c) => <Text>{c.price}</Text>)}
            </View> */}
         </Card.Content>
        
        {userType == "client"?
       <Card.Actions >
       <TouchableOpacity style={{backgroundColor:"#570987", borderRadius:20, marginBottom:10}}>
         <Button onPress={()=>  navigation.navigate('OrderDetails',{orderHeader:orderHeader,orderDetails:orderDetails})} textColor="white" style={{width:150}}>Adjust Details</Button></TouchableOpacity>
     </Card.Actions>
     :<Card.Actions >
     <TouchableOpacity style={{backgroundColor:"#570987", borderRadius:20, marginBottom:10}}>
       <Button onPress={() =>takeOrder(orderHeader)} textColor="white"
        style={{width:150}}>Take Order</Button></TouchableOpacity>
   </Card.Actions>  
      }

         </Card>      
       
         
                        <Portal>
          <Dialog visible={visible} onDismiss={hideDialog} style={{backgroundColor:'white', height:'28%'}}>
            <Dialog.Title>Delete Item</Dialog.Title>
            <Dialog.Content>
              <Text style={{color:'#570987', fontSize:15,marginTop:5}}>Sure to delete item: {itemId} ?</Text>
           {/* <TextInput value={name} style={styles.input} onChangeText={n => setName(n)}/> */}
            </Dialog.Content>
            <Dialog.Actions> 
            <Button onPress={hideDialog}>Cancel</Button>
            
            <TouchableOpacity style={{backgroundColor:"#570987", borderRadius:20}}>
            <Button  onPress={() => deleteItem(itemId)} textColor="white" style={{width:150}}>Delete</Button></TouchableOpacity>
             
            </Dialog.Actions>
          </Dialog>
        </Portal>
        
         </ScrollView>

         </PaperProvider>
 

)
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
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingHorizontal: 70,
      paddingVertical: 6,
      marginTop:3
      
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
      width:'88%',
      shadowColor: '#000',
      shadowOffset: {
        width: 0,
        height: 2,
      },
      shadowOpacity: 0.25,
      shadowRadius: 3.84,
      elevation: 5,
      
      flexDirection: 'row',
      alignItems: 'center',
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
     marginLeft:8,
   //  maxHeight:'75%'
   },
  });


export default OrderDetails;