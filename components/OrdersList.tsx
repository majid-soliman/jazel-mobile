import React, { useState } from 'react';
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

import {Text,TextInput, Button ,Card,Divider, Avatar, Switch } from "react-native-paper";

function ClientOrders({route,navigation}): JSX.Element {
  const [ activeSections, setActiveSections ] = useState([]);
  const [userDetails, setUserDetails] = useState();

  const {userName} = route.params;
  const {orders} = route.params;
  const LeftContent = (props) => <Avatar.Icon {...props} icon="message-plus" />;
  
  const [orList, setOrList] = useState([]);
 // console.log({userName});
 // console.log({orders});
 
for(var i=0; i< orders.length;i++ ){
  orList.push({title:orders[i].creatdOn,content:<Text style={styles.textSmall}>{orders[i].creatdOn}</Text>});
 }

for(var j = 0;j<orList.length;j++){
  console.log(orList[j]);
}
  

const setSections = (sections) => {
  // Setting up a active section state
  setActiveSections(
    sections.includes(undefined) ? [] : sections
  );
};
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
          <Button title="See more..."/>
        </>
      },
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
          <Button title="See more..."/>
        </>
      }
  
  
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
 <Card.Title style={styles.cardTitle} title={userName.name}
           left={LeftContent}
          /> 
    <Divider/>
        <Card.Content style={{width:'100%'}}>
            <View style={{marginTop:3}}>
            <Text style={{marginBottom:10, fontWeight:'bold',fontSize:16}}>Phone:    {userName.phone}</Text>
            <Divider style={{marginBottom:10}}/>
            <Text style={{marginBottom:10, fontWeight:'bold',fontSize:16}}>Email:    {userName.email}</Text>
            </View>
         </Card.Content>
         <Card.Actions>
  
  
  <TouchableOpacity style={{backgroundColor:"#570987", borderRadius:20}}>
    <Button textColor="white" style={{width:150}}>Adjust Details</Button></TouchableOpacity>
</Card.Actions>

         </Card>     


      <Card style={{backgroundColor:'white',width:'95%',marginRight:10,marginLeft:10,marginTop:5,height:'83%',marginBottom:15}}>
      
        <Card.Content>
            <Text style={{marginBottom:20,fontWeight:'bold',color:'#3B30AF'}}>Orders History</Text>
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
            onChange={setSections}
            sectionContainerStyle={styles.accordContainer}
          />
      </ScrollView>
          </View>
         </Card.Content>
         </Card>     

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
    fontSize: 12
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

});

export default ClientOrders;