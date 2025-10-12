import React from 'react'
import { Image, SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'

export default function Support (){
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Hello, how{"\n"}can we help?</Text>
        <TouchableOpacity style={styles.chatsBtn} activeOpacity={0.8}>
          <Text style={styles.chatIcon}>💬</Text>
          <Text style={styles.chatsText}>Chats</Text>
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        <Text style={styles.sectionPrompt}>Need help with a recent order</Text>

        <Text style={[styles.sectionPrompt, { marginTop: 28 }]}>Need help with something else?</Text>

        <TouchableOpacity style={styles.card} activeOpacity={0.9}>
          <Image source={require('../assets/support.jpg')} style={styles.cardIcon} />
          <View style={styles.cardTexts}>
            <Text style={styles.cardTitle}>
              Have an issue with payments, your account, subscriptions or promotions. Speak to our support team
            </Text>
          </View>
          <Text style={styles.chevron}>›</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#ffffff' },
  header: {
    backgroundColor: '#16805B',
    paddingHorizontal: 16,
    paddingTop: 24,
    paddingBottom: 20,
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
  },
  headerTitle: { color: '#ffffff', fontSize: 28, fontWeight: '800', lineHeight: 34 },
  chatsBtn: {
    backgroundColor: '#ffffff',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    height: 40,
    borderRadius: 20,
  },
  chatIcon: { fontSize: 16, marginRight: 6 },
  chatsText: { color: '#0b5b40', fontWeight: '700' },
  content: { padding: 16 },
  sectionPrompt: { color: '#6b7280', fontSize: 16 },
  card: {
    marginTop: 12,
    padding: 14,
    backgroundColor: '#ffffff',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    flexDirection: 'row',
    alignItems: 'center',
  },
  cardIcon: { width: 44, height: 44, borderRadius: 22, marginRight: 12 },
  cardTexts: { flex: 1 },
  cardTitle: { color: '#111827', fontSize: 15, fontWeight: '600' },
  chevron: { marginLeft: 12, fontSize: 28, color: '#9ca3af', lineHeight: 28 },
})
