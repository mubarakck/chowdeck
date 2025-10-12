// Profile.js
import React from 'react';
import { View, Text, ScrollView, Styles, Image, StyleSheet, TouchableOpacity } from 'react-native';

export default function Profile() {
  return (
    <ScrollView style={styles.scrollView}>
    <View style={styles.container}>
      
{/* top area */}
       <View style={styles.settingsheader}>
        <TouchableOpacity style={styles.settingsbanner}>
          <Image source={require('../assets/pp.jpg')} style={styles.settingsbannerImage} />
        </TouchableOpacity>

        <Text style={styles.header}>Mubarak Wumpini</Text>
        </View>
      <View>

{/* settings area */}
{/* hero */}
     <TouchableOpacity style={styles.hero}>
     <Text style={styles.heroText}>Personal</Text>
     </TouchableOpacity>

        <TouchableOpacity style={styles.option}>
          <Text style={styles.optionText}>Profile Details</Text>
          <Text style={styles.arrow}>›</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.option}>
          <Text style={styles.optionText}>Addresses</Text>
          <Text style={styles.arrow}>›</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.option}>
          <Text style={styles.optionText}>Wallet</Text>
          <Text style={styles.arrow}>›</Text>
        </TouchableOpacity>
{/* hero */}
        <TouchableOpacity style={styles.hero}>
     <Text style={styles.heroText}>Services</Text>
     </TouchableOpacity>

        <TouchableOpacity style={styles.option}>
          <Text style={styles.optionText}>Referrals</Text>
          <Text style={styles.arrow}>›</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.option}>
          <Text style={styles.optionText}>Gift Cards</Text>
          <Text style={styles.arrow}>›</Text>
        </TouchableOpacity>
{/* hero */}
        <TouchableOpacity style={styles.hero}>
     <Text style={styles.heroText}>More</Text>
     </TouchableOpacity>

     <TouchableOpacity style={styles.option}>
          <Text style={styles.optionText}>How-Tos</Text>
          <Text style={styles.arrow}>›</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.option}>
          <Text style={styles.optionText}>FAQs</Text>
          <Text style={styles.arrow}>›</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.option}>
          <Text style={styles.optionText}>Get Help</Text>
          <Text style={styles.arrow}>›</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.option}>
          <Text style={styles.optionText}>Legal</Text>
          <Text style={styles.arrow}>›</Text>
        </TouchableOpacity>

        {/* hero */}
        <TouchableOpacity style={styles.hero}>
     <Text style={styles.heroTextL}>v2.0.6(v421)</Text>
     </TouchableOpacity>

      </View>







    </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    
  },
  scrollView: {
    flex: 1,
    
  },
  header: {
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    marginVertical: 20,
    marginBottom: 80,
  },
  settingsheader: {
    backgroundColor: '#fef9f6',
  },
  option: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding:20,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  optionText: {
    fontSize: 15,
  },
  arrow: {
    fontSize: 18,
    color: '#888',
  },
  settingsbanner: {
    marginTop:70,
    marginHorizontal: 10,
    marginLeft:140,
    borderRadius: 10,
    overflow: 'hidden',
    height: 100,
    width: 100,
  },
  settingsbannerImage: {
    width: '100%',
    height: '100%',
  },
  hero: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#f2f2f2',
    padding:20,
    height: 66,
  },
  heroText: {
    fontSize: 16,
    fontWeight: '600',
  },
  heroTextL: {
    fontSize: 13,
    fontWeight: '300',
  },
  
});
