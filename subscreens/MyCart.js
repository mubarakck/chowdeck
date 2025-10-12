import React from 'react'
import { Text, View, Image, StyleSheet, TouchableOpacity } from 'react-native';

export default function MyCart (){
  return (
     <View style={styles.container}>
      <Image source={require('../assets/emptycart.webp')} style={styles.image} resizeMode="contain" />
      <Text style={styles.title}>Your cart is empty</Text>
      <TouchableOpacity style={styles.cta} activeOpacity={0.8}>
        <Text style={styles.ctaText}>Add items to cart</Text>
      </TouchableOpacity>
     </View>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', paddingHorizontal: 20 },
    image: { width: 220, height: 180, marginBottom: 24 },
  title: { fontSize: 18, color: '#9a9a9a', marginBottom: 28 },
  cta: { backgroundColor: '#00533f', paddingVertical: 16, paddingHorizontal: 28, borderRadius: 10, alignSelf: 'stretch', marginHorizontal: 16 },
  ctaText: { color: '#fff', textAlign: 'center', fontSize: 16, fontWeight: '700' }
});
