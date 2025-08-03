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

function ClientOrders({route,navigation}): JSX.Element {
   const {userDetails} = route.params;
   const [ordersHeader,setOrdersHeader] = useState([]);

  const orList = new Array();
  
  loadDetails();
 

  const [ activeSections, setActiveSections ] = useState([]);
  
  const [visible, setVisible] = React.useState(false);
  const showDialog = () => setVisible(true);
  const hideDialog = () => setVisible(false);
  const [name, setName] = React.useState('');

  const [header,setHeader] = useState();
  const [details,setDetails] = useState([]);




 
  //const [userDetails, setUserDetails] = useState();


  const LeftContent = (props) => <Avatar.Icon {...props} icon="message-plus" />;
  
  
  useEffect(() => {
    const fetchOrders = async () => {
      const req = {clientId:userDetails.id}
      try {
        const response = await axios.post('http://192.168.193.199:8080/ordersAPI/getOrdersByClientId',req);
        setOrdersHeader(response.data.orders);
        console.log(response.data);
      } catch (error) {
        console.error('Failed to fetch data', error);
        
      }
    };

    fetchOrders();
  }, []);


 
  async function showOrderDetails(id:number){
    const reqData={
      orderId:id
    }
    const response = await axios.post('http://192.168.193.199:8080/ordersAPI/getOrderDetails',reqData);
    setDetails(response.data.orderDetails);
  }

 

   function loadDetails () {
      ordersHeader.map((order) =>{
      orList.push({title:order.name,content:
   <View>
   <View style={{backgroundColor:'#585858',marginBottom:10}}><Text style={{color:'white',textAlign:'center', fontWeight:700}}>Order Details</Text></View>
   <Text style={styles.textSmall}><Text style={{fontWeight:"bold"}}>Order ID:  </Text>
      {order.id}</Text>
      <Divider/>

      <Text style={styles.textSmall}><Text style={{fontWeight:"bold"}}>From Country: </Text>
      {order.pickupLocatrion}</Text>
      <Divider/>
      <Text style={styles.textSmall}><Text style={{fontWeight:"bold"}}>To Country: </Text>
      {order.toLocation}</Text>
      <Divider/>
      <Text style={styles.textSmall}><Text style={{fontWeight:"bold"}}>Create On: </Text>
      {order.creatdOn}</Text>
      <Divider/>
      <Text style={styles.textSmall}><Text style={{fontWeight:"bold"}}>Phone: </Text>
      {order.phone}</Text>
      <Divider/>
      <Text style={styles.textSmall}><Text style={{fontWeight:"bold"}}>Email: </Text>
      {order.email}</Text>
      <Divider/>
      <Text style={styles.textSmall}><Text style={{fontWeight:"bold"}}>Status: </Text>
      {order.status}</Text>
      <Card.Actions style={{marginTop:5}}>
      <TouchableOpacity style={{backgroundColor:"black", borderRadius:20}}>
      <Button textColor="white"  onPress={()=>{
        setHeader(order);
        showOrderDetails(order.id); 
        console.log({details});
        navigation.navigate('OrderDetails',{orderHeader:order,orderDetails:details,userType:userDetails.type});
   
        }} style={{width:150}}>Order Details</Button></TouchableOpacity>
      </Card.Actions>

      </View> 
    });}
  )
   }  


 
  function print(){
    console.log("Printing !");
  }
  

  
  const sections = [
    {
      title: 'Native development',
      content: <Text style={styles.textSmall}>
        Welcome 
        React Native lets you create truly native apps and
        doesn't compromise your users' experiences. It provides a core set of platform
        agnostic native components
      </Text>
    },
    {
      title: 'Fast refresh',
      content: <Text style={styles.textSmall}>
        See your changes as soon as you save.
        With the power of JavaScript, React Native lets you iterate at
        lightning speed.
      </Text>
    },
    {
      title: 'Cross-platform',
      content:  <><Text style={styles.textSmall}>React components wrap existing native code
        and interact with native APIs via React's declarative UI paradigm
        and JavaScript. This enables native app development for whole new teams
        of developers</Text>
        <View style={styles.seperator}></View>
        <TouchableOpacity style={{backgroundColor:"black",width:150, borderRadius:20}}>
        <Button textColor="white">Adjust Details</Button></TouchableOpacity></>
    },
   
  
  ];

  function renderHeader(section, _, isActive) {
    return (
      <View style={styles.accordHeader}>
        <Text style={styles.accordTitle}>{ section.title }</Text>
        <Icon name={ isActive ? 'chevron-up' : 'chevron-down' }
              size={20} color="#bbb" />
      </View>
    );
  };

  function renderContent(section, _, isActive) {
    return (
      <View style={styles.accordBody}>
        {section.content}
      </View>
    );
  }
  return (
    <SafeAreaView style={styles.container}>
    
 <Card style={{backgroundColor:'white',height:'38%',width:'95%',marginRight:10,marginLeft:10,marginTop:10}}>
 <Card.Title style={styles.cardTitle} title={userDetails.name}
           left={LeftContent}
          /> 
    <Divider/>
        <Card.Content style={{width:'100%'}}>
            <View style={{marginTop:3}}>
            <Text style={{marginBottom:10, fontWeight:'bold',fontSize:16}}>Phone:    {userDetails.phone}</Text>
            <Divider style={{marginBottom:10}}/>
            <Text style={{marginBottom:10, fontWeight:'bold',fontSize:16}}>Email:    {userDetails.email}</Text>
            </View>
         </Card.Content>
         <Card.Actions>
  <TouchableOpacity style={{backgroundColor:"#570987", borderRadius:20}}>
    <Button textColor="white" style={{width:150}}>Adjust Details</Button></TouchableOpacity>
</Card.Actions>

         </Card>     


      <Card style={{backgroundColor:'white',width:'95%',marginRight:10,marginLeft:10,marginTop:5,height:'81%',marginBottom:15}}>
      
        <Card.Content>
        <View
      style={{
        flexDirection: "row",
        justifyContent: "flex-start",
      }}
    >
       <TouchableOpacity style={{backgroundColor:"#570987", borderRadius:20, marginBottom:10}}>
       <Button onPress={()=> navigation.navigate('CreateOrderHeader',{userDetails:userDetails})} textColor="white" style={{width:150}}>New Order</Button></TouchableOpacity>
    </View>
          <View style={{maxHeight:'90%'}}>
          <ScrollView
        contentInsetAdjustmentBehavior="automatic"
      >
          <Accordion
            align="bottom"
            sections={orList}
            activeSections={activeSections}
            renderHeader={renderHeader}
            renderContent={renderContent}
            onChange={(sections) => setActiveSections(sections)}
            sectionContainerStyle={styles.accordContainer}
            
          />

          
      </ScrollView>
          </View>
         </Card.Content>
         </Card>     
         <PaperProvider>
         <Portal>
          <Dialog visible={visible} onDismiss={hideDialog} style={{backgroundColor:'white', height:'80%'}}>
            <Dialog.Title>Alert</Dialog.Title>
            <Dialog.Content>
              <Text variant="bodyMedium">This is simple dialog</Text>
           <TextInput value={name} style={styles.input} onChangeText={n => setName(n)}/>
            </Dialog.Content>
            <Dialog.Actions>
            <Button onPress={hideDialog}>Cancel</Button>
          
            <TouchableOpacity style={{backgroundColor:"#570987", borderRadius:20}}>
            <Button  onPress={() => console.log("Welcome Mr: "+name)} textColor="white" style={{width:150}}>Save</Button></TouchableOpacity>
             
            </Dialog.Actions>
          </Dialog>
        </Portal>
        </PaperProvider>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    maxHeight:'80%',
    alignContent:'center',
    backgroundColor: '#F8F8FF',

 //   backgroundColor:'white'
  },
  accordContainer: {
    paddingBottom: 4
  },
  accordHeader: {
    padding: 12,
    backgroundColor: '#B19CD9',
    //backgroundColor: '#D5CAEB',
     borderRadius:10,
    color: '#eee',
    flex: 1,
    flexDirection: 'row',
    justifyContent:'space-between'
  },
  accordTitle: {
    fontSize: 20,
  },
  accordBody: {
    padding: 12
  },
  textSmall: {
    fontSize: 16,
    marginBottom:10
  },
  seperator: {
    height: 12
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 10,
    width:'95%',
    marginTop:5,
    alignContent:'center',
    
   
       
    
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
  input: { marginVertical: 5, width:'105%',height:45,
    borderRadius: 10, borderTopEndRadius:10,
     borderTopLeftRadius:10,backgroundColor:"#E6E6FA"
     , textShadowColor:"#000" 
    },

});

export default ClientOrders;