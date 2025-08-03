import React, { useContext,useState } from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';

const RadioButtons = () => {
  const [selectedOption, setSelectedOption] = useState('hourly');
 
//   const handleOptionPress = (option) => {
//     setSelectedOption(option);
//     handleDataChange(option);
//   };

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={[
          styles.button,
          selectedOption === 'hourly' ? styles.selected : null,
          { borderTopLeftRadius: 8, borderBottomLeftRadius: 8 }
        ]}
      //  onPress={() => handleOptionPress('hourly')}
      >
        <Text
          style={[
            styles.buttonText,
            selectedOption === 'hourly' ? styles.selectedText : null,
            
          ]}
        >
          Hourly
        </Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={[
          styles.button,
          selectedOption === 'daily' ? styles.selected : null,
        ]}
   //     onPress={() => handleOptionPress('daily')}
      >
        <Text
          style={[
            styles.buttonText,
            selectedOption === 'daily' ? styles.selectedText : null,
          ]}
        >
          Daily
        </Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={[
          styles.button,
          selectedOption === 'monthly' ? styles.selected : null,
          { borderTopRightRadius: 8, borderRightWidth: 1, borderBottomRightRadius: 8  }
        ]}
       // onPress={() => handleOptionPress('monthly')}
      >
        <Text
          style={[
            styles.buttonText,
            selectedOption === 'monthly' ? styles.selectedText : null,
          ]}
        >
          Monthly
        </Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16
  },
  button: {
    backgroundColor: '#fff',
    padding: 10,
    borderWidth: 1,
    borderColor: '#FC7D4F',
    flex: 1,
    borderRightWidth: 0,
    margin: 0,
  },
  selected: {
    backgroundColor: '#FC7D4F', // Change to the color you desire when selected
  },
  buttonText: {
    textAlign: 'center',
    color: 'black',
    fontFamily: 'Figtree-Bold',
  },
  selectedText: {
    color: 'white', // Change to white when selected
  },
});

export default RadioButtons;
