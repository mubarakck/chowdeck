import React, { useState } from 'react'
import { Text, View, TouchableOpacity, StyleSheet, SafeAreaView } from 'react-native';
import MyCart from '../subscreens/MyCart';

export default function Orders (){
  const [activeTab, setActiveTab] = useState('My Cart');

  const renderContent = () => {
    if (activeTab === 'My Cart') return <MyCart />;
    if (activeTab === 'Ongoing') return (
      <View style={styles.placeholderContainer}>
        <Text style={styles.placeholderText}>No ongoing orders</Text>
      </View>
    );
    return (
      <View style={styles.placeholderContainer}>
        <Text style={styles.placeholderText}>No completed orders</Text>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.headerRow}>
        <Text style={styles.headerTitle}>Orders</Text>
      </View>

      <View style={styles.tabsWrapper}>
        {['My Cart', 'Ongoing', 'Completed'].map((label) => {
          const isActive = activeTab === label;
          return (
            <TouchableOpacity
              key={label}
              onPress={() => setActiveTab(label)}
              style={[styles.tabItem, isActive ? styles.tabItemActive : styles.tabItemInactive]}
              activeOpacity={0.8}
            >
              <Text style={[styles.tabText, isActive ? styles.tabTextActive : styles.tabTextInactive]}>{label}</Text>
            </TouchableOpacity>
          );
        })}
      </View>
      {/* Line through text */}
      <TouchableOpacity style={styles.linethrough}></TouchableOpacity>

      <View style={{ flex: 1 }}>
        {renderContent()}
      </View>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  headerRow: { paddingHorizontal: 16, marginTop:26, paddingTop: 8, paddingBottom: 12 },
  headerTitle: { fontSize: 28, fontWeight: '700', color: '#111' },
  linethrough: {
    marginTop: 20,
    marginBottom: 10,
    borderWidth: 2,
    borderColor: '#eeeeee',
  },
  tabsWrapper: {
    flexDirection: 'row',
    backgroundColor: '#eaeaea',
    marginHorizontal: 16,
    borderRadius: 12,
    padding: 6,
    gap: 8
  },
  tabItem: { flex: 1, alignItems: 'center', paddingVertical: 12, borderRadius: 10 },
  tabItemActive: { backgroundColor: '#000' },
  tabItemInactive: { backgroundColor: 'transparent' },
  tabText: { fontSize: 16, fontWeight: '600' },
  tabTextActive: { color: '#fff' },
  tabTextInactive: { color: '#777' },

  placeholderContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  placeholderText: { color: '#777', fontSize: 16 }
});
