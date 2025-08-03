import * as React from 'react';
import { TextInput } from 'react-native';
import { TouchableOpacity, View } from 'react-native';
import { Button, Dialog, Portal, PaperProvider, Text } from 'react-native-paper';
import { StyleSheet} from "react-native";

const Model = () => {
  const [visible, setVisible] = React.useState(false);
  const [name, setName] = React.useState('');

  const showDialog = () => setVisible(true);

  const hideDialog = () => setVisible(false);

  return (
    <PaperProvider>
      <View style={{marginTop:50}}>

        <Button onPress={showDialog}>Show Dialog</Button>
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
      </View>
    </PaperProvider>
  );
};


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
 borderRadius: 10,borderBlockColor:'black', borderTopEndRadius:10,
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


export default Model;