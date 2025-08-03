import { useState } from "react";
import { StyleSheet, View , TouchableOpacity, Alert, Modal, Pressable, FlatList, ScrollView, SafeAreaView} from "react-native";
import React from "react";
import {Text, Button, TextInput, Card,Divider, Avatar, Switch } from "react-native-paper";
import { black, blue100, lightBlue100 } from "react-native-paper/lib/typescript/styles/themes/v2/colors";
import axios from "axios";
import SectionedMultiSelect from 'react-native-sectioned-multi-select';
import { MaterialIcons as Icon } from '@expo/vector-icons';
import { setStatusBarBackgroundColor } from "expo-status-bar";
import { Link } from "@react-navigation/native";
import { LogBox } from "react-native";
import FlashMessage, { showMessage } from 'react-native-flash-message';


interface Props {
    userName: "Login";
  }
  

const Login = ({navigation}) =>{

    const LeftContent = (props) => <Avatar.Icon {...props} icon="message-plus" />;
    const [userName,setUserName] = useState('');
    const [password, setPassword] = useState('');
    const [userDetails, setUserDetails] = useState([]);
    const [showRegister, setShowRegister] = useState(false);
    const [ordersHeader,setOrdersHeader] = useState<[]>([]);
    const [errorMessage, setErrorMessage] = useState('');
    const [orList, setOrList] = useState([]);
    const [countries, setCountries] = useState([]);
    
    const reqData = {
      userName:userName,
      password:password
    }


    LogBox.ignoreLogs([
      'Non-serializable values were found in the navigation state',
    ]);

    

    const login = async () =>{
      try{
        
        if(!userName){
          handleMessage('danger','Username is required!');
        }
        else if(!password){
          handleMessage('danger','Password is reuired!');
        }
        else{
       const response = await axios.post('http://192.168.193.199:8080/accountsAPI/login',reqData);
       console.log(response.data.userDetails);
     //  navigation.navigate('Accounts',{title:'Welcome Majid Soliman'});
       if(response.status === 200){
       if(response.data.userDetails!="Incorrect username or password!"){
        setUserDetails(response.data.userDetails);
        if(response.data.userDetails.type =="client"){
          setOrdersHeader(response.data.ordersHeaders.orders); 
          
          navigation.navigate('ClientOrders',{userDetails:response.data.userDetails,ordersHeader:ordersHeader});
          }else if(response.data.userDetails.type =="user"){
            response.data.countries.map((a:any) =>countries.push({fromCountry: a, toCountry: a}));
            console.log("User type in Login: "+response.data.userDetails.type);
            navigation.navigate('OpenedOrders',{userCountries:countries,userType:response.data.userDetails.type,userDetails:response.data.userDetails});
          }
                 console.log(response.data.userDetails.type);
                }
                else if (response.data.userDetails=="Incorrect username or password!"){
                  console.log(response.data.userDetails);
                   setShowRegister(true);        
                   setErrorMessage(response.data.userDetails);
                }
      }}
       }
      
      catch(error){
       console.log("Error: "+error);
      }
     }

     function handleMessage(type,message) {
      showMessage({
        message: message,
        duration:5000,type:type
      });
    }

   

return(<SafeAreaView style={styles.container} >
  <FlashMessage/>
    <Card style={styles.card}>
            <Card.Title style={styles.cardTitle} 
            //title={userName.id}  
              title="User Name" 
            left={LeftContent}
              /> 
        <Divider/>
        <Card.Content style={{marginTop:20, marginBottom:10}}>
        <TextInput label="User name" value={userName} onChangeText={n => setUserName(n)} style={styles.input} />
    <TextInput 
      value={password}
      onChangeText={e => setPassword(e)}
      label="Password" style={styles.input} />
    
       {showRegister ?
     (<View style={{marginTop:10}}>
      <Text style={styles.errorText}>{errorMessage}</Text>
      <View style={styles.row}>
      <Text>Dont Have Account?   </Text>
      {/* <Link to={{ screen: 'Accounts', params: { userName: userDetails } }}>
      Go to Jane's profile
    </Link> */}
    <Link to='/Accounts' style={{color:'green', fontWeight:'bold', fontSize:15}}>Register now</Link>
      </View>
     </View>
     ):null
     }
   <Divider/>
         
         </Card.Content>



<Card.Actions style={{marginBottom:20}}>
  <View style={{alignItems:'center',  width:'100%'}}> 
  
  <TouchableOpacity style={{backgroundColor:"#570987", borderRadius:20}}>
    <Button onPress={login} textColor="white" style={{width:150}}>Login</Button></TouchableOpacity>
    <Button>Exit</Button>
    </View>
</Card.Actions>

       </Card>

</SafeAreaView>)

}


const styles = StyleSheet.create({
    container: {
     flex: 1,
     alignItems: 'center',
     justifyContent: 'center',
     width:'100%',
     backgroundColor: '#F8F8FF',
     height:'70%'
     
    
   },
   button: {
     alignItems: 'center',
     backgroundColor: '#DDDDDD',
     padding: 10,
   },
   input: { marginVertical: 5, width:'105%',height:50,marginBottom:5,
   borderRadius: 10, borderTopEndRadius:10,
    borderTopLeftRadius:10,backgroundColor:"#E6E6FA", textShadowColor:"#000" },
   row: {
     alignItems: "center",
     flexDirection: "row",
     marginVertical: 10,
     //justifyContent: "space-between",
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

 errorText :{
  color:'#b30000',
 }
 });
 
export default Login;