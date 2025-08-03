import { useState } from "react";
import { StyleSheet, View , TouchableOpacity, Alert, Modal, Pressable} from "react-native";
import React from "react";
import {Text, Button, TextInput, Card,Divider, Avatar, Switch, PaperProvider, Dialog, Portal } from "react-native-paper";

import { blue100, lightBlue100 } from "react-native-paper/lib/typescript/styles/themes/v2/colors";
import axios from "axios";
import SectionedMultiSelect from 'react-native-sectioned-multi-select';
import { MaterialIcons as Icon } from '@expo/vector-icons';
import { setStatusBarBackgroundColor } from "expo-status-bar";
import SlidingUpPanel from "rn-sliding-up-panel";


interface Props {
    title: string;
  }
// const Accounts:React.FC<Props> = ({title},{navigation}) =>{
  const Accounts  = ({route,navigation})=>{
  const  [name,setName] = useState('');
  const  [email,setEmail] = useState('');
  const  [phone,setPhone] = useState('');
  const  [password,setPassword] = useState('');
  const [modalVisible, setModalVisible] = useState(false);
  const [traveler , setTraveler] = useState(false);
  const [otp,setOtp] = useState('');

  const countries = [
  { name: 'saudi', id: 'saudi'},
  { name: 'oman', id: 'oman'},
  { name: 'sudan', id: 'sudan'},
  { name: 'egypt', id: 'egypt' },
  { name: 'UAE', id: 'UAE'},
];

 // const {title} = route.params;
  const [selectedItems, setSelectedItems] = useState([]);
  const [selectedOption, setSelectedOption] = useState('client');
  const [visible, setVisible] = useState(false);
  const [userType,setUserType] = useState('client');

  //const showDialog = () => setVisible(true);
  const showDialog = () => setVisible(true);
  const hideDialog = () => setVisible(false);
 
  
  
  const handleOptionPress = (option) => {
    setSelectedOption(option);
    setTraveler(true);
    setUserType(option);
    if(option=='client'){
      hideCountries('client');
    }
    console.log("Type: "+option);
    console.log(traveler);
   // handleDataChange(option);
  };

  const hideCountries=(option)=>{
    setSelectedOption(option);
    setTraveler(false);
    console.log(traveler);
  }

  const reqData={
    name:name,
    email:email,
    phone:phone,
    password:password,
    userType:userType,
    selectedItems:selectedItems,      
  }

  const handleModal = ( data: any) => setModalVisible(() => !modalVisible);
  const [userDetails,setUserDetails] = useState([]);

  const getData = async () =>{
    try{
   // showDialog();
    console.log("Data: "+reqData.name);
    console.log('Selected:', selectedItems);

    const response = await axios.post('http://192.168.193.199:8080/accountsAPI/saveAccount',reqData);
    setUserDetails(response.data);
     
    if(response.status === 200){
      console.log(response.data);
     if(userType=="client"){
      navigation.navigate('CreateOrderHeader',{userDetails:response.data});
     }else if (userType=="user"){
      // navigation.navigate('CreateOrdedr',userName:'response.data.nam'});
      handleModal(response.data);
    }}
   }
   catch(error){
    console.log("Error: "+error);
   }
  }

  
  const LeftContent = (props) => <Avatar.Icon {...props} icon="message-plus" />;

  function display (){
   setModalVisible(true);

  }
  
  return (
    <PaperProvider>
    <View style={styles.container}>
    <Card style={styles.card}>
        <Card.Title style={styles.cardTitle} title="Account"
           left={LeftContent}
          /> 
    <Divider/>
    <Card.Content style={{marginTop:20}}>
   
   
   <TextInput label="Name" value={name} onChangeText={n => setName(n)} style={styles.input} />
    <TextInput 
      value={phone}
      onChangeText={e => setPhone(e)}
      label="Phone" style={styles.input} />
    <TextInput
     value={email}
      onChangeText={e => setEmail(e)}
      label="Email"
      style={styles.input}
      textContentType="emailAddress"
      autoCapitalize="none"
         
    />
    <TextInput
       value={password}
      onChangeText={e => setPassword(e)}
      label="Password"
      style={styles.input}
      secureTextEntry
      textContentType="password"
    />
    <TextInput
      label="Repeat Password"
      style={styles.input}
      secureTextEntry
      textContentType="password"
    />
   
     <View style={styles.container2}>
       <TouchableOpacity
        style={[
          styles.button,
          selectedOption === 'client' ? styles.selected : {backgroundColor:'white',borderColor:'#570987'},
          { borderTopLeftRadius: 8,borderWidth:1, borderBottomLeftRadius: 8, width:'60%' }
        ]}
        onPress={() => handleOptionPress('client')}
      >
        <Text
          style={[
            styles.buttonText,
            selectedOption === 'client' ? styles.selectedText : null,
            
          ]}
        >
          Client
        </Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={[
          styles.button,
          selectedOption === 'user' ? styles.selected :{backgroundColor:'white'},
          { borderTopRightRadius: 8, borderWidth: 1, borderBottomRightRadius: 8 , width:'60%',borderColor:'#570987' }
        ]}
        onPress={() => handleOptionPress('user')}
      >
        <Text
          style={[
            styles.buttonText,
            selectedOption === 'user' ? styles.selectedText : null,
          ]}
        >
          User
        </Text>
      </TouchableOpacity>
     </View>
     
      {traveler ? (  <View>
        <SectionedMultiSelect
             items={countries}
             IconRenderer={Icon}
             uniqueKey="id"
             onSelectedItemsChange={setSelectedItems}
             selectedItems={selectedItems}
         />
         </View>
       ):null}
   <Divider/>
       <View style={styles.row}>
      <Text>Terms Accept</Text>
      <Switch />
    </View>
  
  
  
  </Card.Content>
  <Divider/>
  
  <Card.Actions>
  
      <Button>Cancel</Button>
      <TouchableOpacity style={{backgroundColor:"#570987", borderRadius:20}}>
        <Button onPress={getData} textColor="white" style={{width:150}}>Save</Button></TouchableOpacity>
        
    </Card.Actions>
          {/*
           <Card.Cover source={{ uri: 'https://picsum.photos/700' }} />
     */}

       
       
        

</Card>
<Portal>
          <Dialog visible={visible} onDismiss={hideDialog} style={styles.dialog}>
            <Dialog.Title>Alert</Dialog.Title>
            <Dialog.Content>
            <Text variant="bodyMedium">OTP Sent to your E-mail</Text>
            <TextInput 
      value={otp}
      onChangeText={e => setOtp(e)}
      label="OTP" style={styles.otpText} />

         
            </Dialog.Content>
            <Dialog.Actions>
            <Divider/>
            <Button>Cancel</Button>
      <TouchableOpacity style={{backgroundColor:"#570987", borderRadius:20}} onPress={hideDialog}>
        <Button onPress={hideDialog} textColor="white" style={{width:100}}>OK</Button></TouchableOpacity>
          
              {/* <Button onPress={hideDialog}>Cancel</Button>
              <Button onPress={hideDialog}>Verify</Button> */}
            </Dialog.Actions>
          </Dialog>
        </Portal>
             


 <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => {
          Alert.alert('Modal has been closed.');
          setModalVisible(!modalVisible);
        }}>
        <View style={styles.centeredView}>
          <View style={styles.modalView}>
            <Text style={styles.modalText}>{reqData.name} has Saved Currectlly</Text>
            <Pressable
              style={[styles.button, styles.buttonClose]}
              onPress={() => setModalVisible(!modalVisible)}>
              <Text style={styles.textStyle}>Hide Modal</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
</View>


</PaperProvider>

    );
} ;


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
  });
  


export default Accounts;