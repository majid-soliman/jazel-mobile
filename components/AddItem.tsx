import React, {useState} from 'react';
import {View,TouchableOpacity,StyleSheet,Alert} from 'react-native';
import {Text, Button, TextInput, Card,Divider, Avatar, Switch } from "react-native-paper";

export interface IItem {
  item: string;
  price:String;
  quantity: string;
}
interface Props {
  setShoppingList: React.Dispatch<React.SetStateAction<IItem[]>>;
  shoppingList: IItem[];
}

const AddItem: React.FC<Props> = ({shoppingList, setShoppingList}) => {
  const [item, setItem] = useState('');
  const [price, setPrice] = useState('');
  const [quantity, setQuantity] = useState('');
  const addItem = () => {
    if (!item) {
      Alert.alert('No Item!', 'You need to enter an item');
    } else {
      setShoppingList([
        ...shoppingList,
        {
          item,
          price,
          quantity: quantity || '1',
        },
      ]);
      setItem('');
      setPrice('');
      setQuantity('');
    }
  };

  const cleareFields = () =>{
    setItem('');
      setPrice('');
      setQuantity('');
  }
  return (
    <View>
      
      {/* <Text style={styles.heading}>Add Shopping Item</Text> */}
      
        <TextInput
          style={styles.input}
          placeholder="Enter item"
          value={item}
          onChangeText={text => setItem(text)}
        />
        <TextInput
          style={styles.input}
          placeholder="Item Price"
          keyboardType="numeric"
          value={price}
          onChangeText={q => {
            setPrice(q);
          }}
        />
         <TextInput
          style={styles.input}
          placeholder="Enter quantity"
          keyboardType="numeric"
          value={quantity}
          onChangeText={q => {
            setQuantity(q);
          }}
        />


<Card.Actions style={{marginBottom:15}}>
  
      <Button onPress={cleareFields}>Cleare</Button>
      <TouchableOpacity style={{backgroundColor:"#570987", borderRadius:20}}>
        <Button onPress={addItem} textColor="white" style={{width:150}}>Add Item</Button></TouchableOpacity>
    </Card.Actions>
      {/* <TouchableOpacity style={{backgroundColor:"#570987", borderRadius:20}}>
        <Button onPress={addItem} textColor="white" >Add Item</Button></TouchableOpacity> */}

        {/* <TouchableOpacity style={styles.addItemButton} onPress={addItem}>
          <Text style={styles.buttonText}>Add Item</Text>
        </TouchableOpacity>
       */}
      
      
      </View>
    
  );
};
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
 input: { marginVertical: 5, width:'105%',height:45,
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
   height: 80,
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
});

export default AddItem;