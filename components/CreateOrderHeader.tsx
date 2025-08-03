import { useState } from "react";
import { StyleSheet, View , TouchableOpacity, Alert, Modal, Pressable} from "react-native";
import React from "react";
import {Text, Button, TextInput, Card,Divider, Avatar, Switch, PaperProvider, Dialog, Portal } from "react-native-paper";
import { Dropdown } from 'react-native-element-dropdown';

import { blue100, lightBlue100 } from "react-native-paper/lib/typescript/styles/themes/v2/colors";
import axios from "axios";
import SectionedMultiSelect from 'react-native-sectioned-multi-select';
import { MaterialIcons as Icon } from '@expo/vector-icons';
import { setStatusBarBackgroundColor } from "expo-status-bar";
import SlidingUpPanel from "rn-sliding-up-panel";
import { Colors } from "react-native/Libraries/NewAppScreen";
import AntDesign from '@expo/vector-icons/AntDesign';
import FlashMessage, { showMessage } from 'react-native-flash-message';


const CreateOrderHeader = ({route,navigation}) =>{

  const [name, setName] = useState('');
  const [location,setLocation] = useState('');
  const [delivringPhoe, setDelivringPhone] = useState('');
  const [deliveringEmail, setDelivringEmail] = useState('');
   const LeftContent = (props) => <Avatar.Icon {...props} icon="message-plus" />;
  const [fromCountry, setFromCountry] = useState<String>();
  const [toCountry, setToCountry] = useState<String>();
  const [isFocus, setIsFocus] = useState(false);

  
  const renderLabel1 = () => {
    if (fromCountry || isFocus) {
      return (
        <Text style={[styles.label, isFocus && { color: 'blue' }]}>
          Dropdown label
        </Text>
      );
    }
    return null;
  };

  const renderLabe2 = () => {
    if (toCountry || isFocus) {
      return (
        <Text style={[styles.label, isFocus && { color: 'blue' }]}>
          Dropdown label
        </Text>
      );
    }
    return null;
  };


  const countries = [
    { label: 'saudi', value: 'saudi'},
    { label: 'oman', value: 'oman'},
    { label: 'sudan', value: 'sudan'},
    { label: 'egypt', value: 'egypt' },
    { label: 'UAE', value: 'UAE'},
  ];
   
const orderHeader={
  name:name,
  phone:delivringPhoe,
  email:deliveringEmail,
  fromCountry:fromCountry,
  toCountry:toCountry

}
const next = () =>{

if(!name){ 
handleMessage('danger','Name required!');
}else
if(!delivringPhoe){
  handleMessage('danger','Email is required!');
}else
if(!deliveringEmail){
  handleMessage('danger','Email is required!');
}else
if(!fromCountry){
  handleMessage('danger','Please select pickup country!');
}else
if(!toCountry){
  handleMessage('danger','Please select the destination country!');
}else{
const {userDetails} = route.params;

   console.log("Login Details: "+userDetails);
 
    navigation.navigate('CreateOrder',{userDetails:userDetails,orderHeader:orderHeader});
  }}

 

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

  function handleMessage(type,message) {
    showMessage({
      message: message,
      duration:5000,type:type
    });
  }

  return (
  
  <PaperProvider>
     <View style={styles.container}>
     <FlashMessage/>
    <Card style={styles.card}>
        <Card.Title style={styles.cardTitle} title="Delivery details"
           left={LeftContent}
          /> 
    <Divider/>
    <Card.Content style={{marginTop:20}}>
   
   
   
     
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
         <TextInput label="Name" value={name} onChangeText={n => setName(n)} style={styles.input} />
    <TextInput 
      value={delivringPhoe}
      onChangeText={e => setDelivringPhone(e)}
      label="Phone" style={styles.input} />
    <TextInput 
      value={deliveringEmail}
      onChangeText={e => setDelivringEmail(e)}
     textContentType="emailAddress"
    label="Email" style={styles.input} />
  
   <Divider style={{marginTop:10}}/>
   <Card.Actions style={{marginBottom:20, width:'100%'}}>
   
   <Button>Cancel</Button>
   <TouchableOpacity style={{backgroundColor:"#570987", borderRadius:20}}>
     <Button    onPress={next} textColor="white" style={{width:150}}>Next</Button></TouchableOpacity>
 </Card.Actions>
   
   </Card.Content>
</Card>
</View>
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
 button: {
   alignItems: 'center',
   backgroundColor: '#DDDDDD',
   padding: 10,
 },
 input: {  width:'105%',
 borderRadius: 10, borderTopEndRadius:10,marginBottom:10,
  borderTopLeftRadius:10,backgroundColor:"#E6E6FA", borderColor: '#BEBEBE', borderWidth:1, textShadowColor:"#000" },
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
 dropdown1: {
  height: 50,
  width:'105%',
  borderColor: 'gray',
  borderWidth: 0.5,
  borderRadius: 8,
  paddingHorizontal: 8,
  backgroundColor:'#E6E6FA',
  marginBottom:5,
  marginVertical: 5,
 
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
  width:'105%',
  borderColor: 'gray',
  borderWidth: 0.5,
  borderRadius: 8,
  paddingHorizontal: 8,
  backgroundColor:'#E6E6FA',
  marginBottom:12,
  marginVertical: 5,
  shadowColor: '#000',
  shadowOffset: {
    width: 0,
    height: 2,
  },
 // shadowOpacity: 0.25,
  shadowRadius: 3.84,
  elevation: 5,
 
},
label: {
  position: 'absolute',
  backgroundColor: 'white',
  left: 22,
  top: 8,
  zIndex: 999,
  paddingHorizontal: 8,
  fontSize: 14,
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

export default CreateOrderHeader;