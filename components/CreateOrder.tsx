import { useState } from "react";
import { StyleSheet, View , TouchableOpacity, Alert, Modal, Pressable, FlatList, ScrollView, SafeAreaView} from "react-native";
import React from "react";
import {Text, Button, TextInput, Card,Divider, Avatar, Switch } from "react-native-paper";
import { black, blue100, lightBlue100 } from "react-native-paper/lib/typescript/styles/themes/v2/colors";
import axios from "axios";
import SectionedMultiSelect from 'react-native-sectioned-multi-select';
import { MaterialIcons as Icon } from '@expo/vector-icons';
import { setStatusBarBackgroundColor } from "expo-status-bar";
import AddItem, { IItem } from "./AddItem";
import Item from "./Item";

import StickyHeaderFlatlist from 'react-native-sticky-header-flatlist';


interface Props {
  userName: [];
}

const CreateOrder  = ({route,navigation})=>{

  const {userDetails} = route.params;
  const {orderHeader} = route.params;
  

  console.log("UserDetails: "+userDetails.id);
  
  
  const display = () =>{
    console.log(shoppingList);
 }  

    const [shoppingList, setShoppingList] = useState<IItem[]>([]);
    
    const [showForm, setShowForm] = useState(true);
    const [showSucess,setShowSucess] = useState(false);


    const LeftContent = (props) => <Avatar.Icon {...props} icon="message-plus" />;
        
   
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

  const reqData={
    items:shoppingList,
    orderHeader:orderHeader,
   userId:userDetails.id,
  }

  const saveOrder = async () =>{
    try{
    //  console.log("Data: "+reqData.name);
    //  console.log('Selected:', selectedItems);   
    // navigation.navigate('Accounts',{title:'Jomb to the next Screen'});
    console.log(reqData);
     const response = await axios.post('http://192.168.193.199:8080/ordersAPI/saveOrder',reqData);
   //  navigation.navigate('Accounts',{title:'Welcome Majid Soliman'});
     if(response.status === 200){
       console.log(response.data);
       console.log("User Detailis "+userDetails);
      setShowForm(false);
      setShowSucess(true);
      //  handleModal(response.data);
     }
    }
    catch(error){
     console.log("Error: "+error);
    }
   }
 
   
  
  const cleareList = () =>{
    setShoppingList([]);
  }

  const newOrder = () =>{
    setShowForm(true);
    setShowSucess(false);
    cleareList();
  }
  
    
    return(<SafeAreaView style={styles.container} >
       {/* <ScrollView contentContainerStyle={{ flexGrow: 0,width:'100%', justifyContent: 'center' }}> */}
        <Card style={styles.card}>
            <Card.Title style={styles.cardTitle} 
            //title={userName.id}  
              title={userDetails.name}
            left={LeftContent}
              /> 
        <Divider/>
        <Card.Content style={{marginTop:20}}>
        {showForm ? (
      <AddItem
      setShoppingList={setShoppingList}
      shoppingList={shoppingList}
    />
    
        ) : null}
      
      {showSucess ? (
     <Text style={{marginBottom:10}}>Your Order has Successfuly Created</Text>
     
    
        ) : null}
         </Card.Content>

         {showSucess ? (
          
         <Card.Actions style={{marginBottom:20}}>
   
  <Button>Exit</Button>
  <TouchableOpacity style={{backgroundColor:"#570987", borderRadius:20}}>
    <Button  onPress={newOrder} textColor="white" style={{width:150}}>New Order</Button></TouchableOpacity>
</Card.Actions>
 ) : null}
       </Card>

       {showForm ? (
       <Card style={styles.card2}>
       <Card.Title style={styles.cardTitle2} title="Item              Price            Quantity"  
                            /> 
        <Divider/>
        <Card.Content style={{backgroundColor: '#E6E6FA',width:'100%',borderColor:'#C0C0C0', borderWidth:1,borderRadius: 10}} >
          <View style={{maxHeight:210}}>
        
         <ScrollView style={styles.scrollView}>
          
    <FlatList style={{width:'100%'}}
        data={shoppingList}
        keyExtractor={(item, index) => `${item.item}-${index}`}
        renderItem={({item}) => (
          <Item item={item.item} price={item.price} quantity={item.quantity} />
        )}
          ItemSeparatorComponent={ItemSeparatorView}
     />
      </ScrollView>
        </View>
        </Card.Content>
         <Divider/>
        <Card.Actions>
  
      <Button onPress={cleareList}>Cleare list</Button>
      <TouchableOpacity style={{backgroundColor:"#570987", borderRadius:20}}>
        <Button onPress={saveOrder} textColor="white" style={{width:150}}>Submit Order</Button></TouchableOpacity>
    </Card.Actions>
  
       </Card>
        ) : null}
       {/* </ScrollView> */}
       </SafeAreaView>
       
    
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
   button: {
     alignItems: 'center',
     backgroundColor: '#DDDDDD',
     padding: 10,
   },
   input: { marginVertical: 5, width:'105%',
   borderRadius: 10, borderTopEndRadius:10,
    borderTopLeftRadius:10,backgroundColor:"#E6E6FA", textShadowColor:"#000" },
   row: {
     alignItems: "center",
     flexDirection: "row",
     marginVertical: 20,
     justifyContent: "space-between",
     width:'95%',
   },
   card: {
     backgroundColor: '#fff',
     borderRadius: 10,
     padding: 10,
     width:'88%',
     marginTop:30,
     
    
        
     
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
   card2: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 10,
    width:'88%',
    marginTop:10,
   marginBottom:20,
  
    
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
  headerFooterStyle:{
 width: '100%',
    height: 30,
    backgroundColor: '#606070',
  },
    heaedrTextStyle: {
   
    color: '#fff',
    fontSize: 12,
    padding: 7,
  },
   cardImage: {
     width: 80,
     height: 80,
     borderRadius: 40,
     marginRight: 20,
   },
   cardContent: {
     flex: 1,
     paddingTop:20,
     width:'95%',
     alignItems:'center',
     backgroundColor: '#E6E6FA',
    },
   cardTitle: {
     fontSize: 10,
     fontWeight:"bold",
     width:'100%',
     height:'5%',
     
   },
   cardTitle2: {
    fontSize: 10,
    fontWeight:"bold",
    width:'100%',
    height:'5%',
    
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
 scrollView: {
   
  width:'100%',
   marginHorizontal: 5,
   alignContent:'center'
 },
 });
 
export default CreateOrder;