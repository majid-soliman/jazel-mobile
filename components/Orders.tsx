import React, {useState} from 'react';
import {SafeAreaView, StyleSheet, View, FlatList, ScrollView,Text, Button} from 'react-native';
import AddItem, { IItem } from './AddItem';
import Header from './Header';
import Item from './Item';


const Orders = ({navigation}) => {
  const [shoppingList, setShoppingList] = useState<IItem[]>([]);

    const display = () =>{
      
       console.log(shoppingList);
    }  

  return (
    <SafeAreaView style={styles.container}>
    <Header title="Shopping List" />
    <View style={styles.contentWrapper}>
      <AddItem
        setShoppingList={setShoppingList}
        shoppingList={shoppingList}
      />
      
    </View>

    <ScrollView style={styles.scrollView}>
    <FlatList
        data={shoppingList}
        keyExtractor={(item, index) => `${item.item}-${index}`}
        renderItem={({item}) => (
          <Item item={item.item} quantity={item.quantity} />
        )}
      />
      </ScrollView>
      <View>
        <Button onPress={display} title="Display"/>
      </View>
  </SafeAreaView>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#e8e7e3',
    width:'100%'
  },
  contentWrapper: {
    padding: 20,
  },
  scrollView: {
   // backgroundColor: 'white',
    marginHorizontal: 20,
  },
  text: {
    fontSize: 42,
  },
});
export default Orders;
