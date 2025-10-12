import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { FlatList, Image, Keyboard, Pressable, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import AsyncStorage from '@react-native-async-storage/async-storage'

const STORAGE_KEY = '@recent_searches_v1'
const MAX_RECENTS = 10

// Simple demo data for Explore and Trending
const categories = [
  { name: 'Waakye', image: require('../assets/roundabrefi.jpg') },
  { name: 'Mashed Kenkey', image: require('../assets/kenkey.jpg') },
  { name: 'Kelewele', image: require('../assets/kelewele.jpeg') },
  { name: 'Pizza', image: require('../assets/roundpizzahut.png') },
]

const trending = [
  { id: 'mon', title: 'KFC Monday Madness', subtitle: '', image: require('../assets/kfc.png') },
  { id: 'tue', title: 'KFC Tuesday Madness', subtitle: '', image: require('../assets/kfc.png') },
  { id: 'fri', title: 'KFC Friday Madness', subtitle: '', image: require('../assets/kfc.png') },
]

export default function Search() {
  const [query, setQuery] = useState('')
  const [recent, setRecent] = useState([])
  const [isDropdownOpen, setIsDropdownOpen] = useState(false)
  const inputRef = useRef(null)

  useEffect(() => {
    const load = async () => {
      try {
        const raw = await AsyncStorage.getItem(STORAGE_KEY)
        if (raw) {
          const parsed = JSON.parse(raw)
          if (Array.isArray(parsed)) setRecent(parsed)
        }
      } catch (e) {
        // ignore storage errors
      }
    }
    load()
  }, [])

  const persistRecent = useCallback(async (items) => {
    setRecent(items)
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(items))
    } catch (e) {
      // ignore storage errors
    }
  }, [])

  const addRecent = useCallback(async (text) => {
    const normalized = text.trim()
    if (!normalized) return
    const deduped = [normalized, ...recent.filter((r) => r.toLowerCase() !== normalized.toLowerCase())]
    const limited = deduped.slice(0, MAX_RECENTS)
    await persistRecent(limited)
  }, [persistRecent, recent])

  const onSubmit = useCallback(async () => {
    const value = query.trim()
    if (!value) return
    await addRecent(value)
    Keyboard.dismiss()
    setIsDropdownOpen(false)
    // Trigger your actual search logic here
  }, [addRecent, query])

  const onSelectRecent = useCallback(async (text) => {
    setQuery(text)
    await addRecent(text)
    Keyboard.dismiss()
    setIsDropdownOpen(false)
    // Trigger your actual search logic here
  }, [addRecent])

  const onRemoveItem = useCallback(async (text) => {
    const filtered = recent.filter((r) => r !== text)
    await persistRecent(filtered)
  }, [persistRecent, recent])

  const onClearAll = useCallback(async () => {
    await persistRecent([])
  }, [persistRecent])

  const filteredRecent = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return recent
    return recent.filter((r) => r.toLowerCase().includes(q))
  }, [query, recent])

  return (
    <View style={styles.container}>
      <View style={styles.searchBar}>
        <Text style={styles.searchIcon}>🔍</Text>
        <TextInput
          ref={inputRef}
          value={query}
          onChangeText={setQuery}
          placeholder="Food, drinks, groceries e.t.c"
          placeholderTextColor="#8f9aa3"
          returnKeyType="search"
          onFocus={() => setIsDropdownOpen(true)}
          onSubmitEditing={onSubmit}
          style={styles.input}
        />
        {!!query && (
          <TouchableOpacity onPress={() => setQuery('')} style={styles.clearBtn}>
            <Text style={styles.clearBtnText}>✕</Text>
          </TouchableOpacity>
        )}
      </View>

      {isDropdownOpen && filteredRecent.length > 0 && (
        <View style={styles.dropdownWrapper}>
          <View style={styles.dropdown}>
            <View>
              {filteredRecent.map((item, index) => (
                <View key={item}>
                  <View style={styles.itemRow}>
                    <TouchableOpacity style={styles.itemMain} onPress={() => onSelectRecent(item)}>
                      <Text numberOfLines={1} style={styles.itemText}>{item}</Text>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => onRemoveItem(item)} style={styles.removeBtn}>
                      <Text style={styles.removeText}>Remove</Text>
                    </TouchableOpacity>
                  </View>
                  {index !== filteredRecent.length - 1 && <View style={styles.separator} />}
                </View>
              ))}
              <TouchableOpacity onPress={onClearAll} style={styles.clearAll}>
                <Text style={styles.clearAllText}>Clear all</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      )}

      {/* Content */}
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>

                 {/* Line through text */}
                 <TouchableOpacity style={styles.linethrough}></TouchableOpacity>


        {/* Categories Section */}
        <Text style={styles.sectionTitle}>Categories</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoriesScroll}>
          {categories.map((cat, index) => (
            <View key={index} style={styles.categoryItem}>
              <Image source={cat.image} style={styles.categoryImage} />
              <Text style={styles.categoryText}>{cat.name}</Text>
            </View>
          ))}
        </ScrollView>


                 {/* Line through text */}
                 <TouchableOpacity style={styles.linethrough}></TouchableOpacity>

        {/* Trending Section */}
        <Text style={styles.sectionTitle}>Trending 🔥</Text>
        <View style={styles.trendingList}>
          {trending.map((item) => (
            <TouchableOpacity key={item.id} style={styles.trendingRow}>
              <Image source={item.image} style={styles.trendingThumb} />
              <View style={styles.trendingMeta}>
                <Text style={styles.trendingTitle}>{item.title}</Text>
                {!!item.subtitle && <Text style={styles.trendingSubtitle}>{item.subtitle}</Text>}
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </View>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 12, backgroundColor: '#ffffff' },
  searchBar: {
    marginTop: 60,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#d7dbe0',
    borderRadius: 10,
    paddingHorizontal: 10,
    height: 60,
    backgroundColor: '#eeeeee',
  },
  searchIcon: { fontSize: 16, marginRight: 6 },
  input: { flex: 1, color: '#111827', paddingVertical: 6 },
  clearBtn: { paddingHorizontal: 6, paddingVertical: 4 },
  clearBtnText: { fontSize: 16, color: '#9aa3ab' },
  dropdownWrapper: {},
  dropdown: {
    marginTop: 8,
    borderWidth: 1,
    borderColor: '#d7dbe0',
    borderRadius: 10,
    backgroundColor: '#fff',
    overflow: 'hidden',
  },
  itemRow: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12, paddingVertical: 10 },
  itemMain: { flex: 1 },
  itemText: { color: '#111827' },
  removeBtn: { paddingHorizontal: 6, paddingVertical: 2 },
  removeText: { color: '#6b7280', fontSize: 12 },
  separator: { height: 1, backgroundColor: '#eef1f4' },
  clearAll: { paddingVertical: 10, alignItems: 'center' },
  clearAllText: { color: '#e11d48', fontWeight: '600' },
  content: { marginTop: 12
   },
  sectionTitle: {
    fontWeight: '700',
    fontSize: 16,
    marginTop: 12,
    marginBottom: 8,
    color: '#111827',
  },
  categoriesScroll: { paddingVertical: 6 },
  categoryItem: { marginRight: 18, alignItems: 'center' },
  categoryImage: { width: 60, height: 60, borderRadius: 8, marginBottom: 6 },
  categoryText: { fontSize: 12, fontWeight: '600' },
  trendingList: { marginTop: 4 },
  trendingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#eef1f4',
  },
  trendingThumb: { width: 44, height: 44, borderRadius: 8, marginRight: 12, backgroundColor: '#f3f4f6' },
  trendingMeta: { flex: 1 },
  trendingTitle: { fontWeight: '700', color: '#111827' },
  trendingSubtitle: { color: '#6b7280', fontSize: 12, marginTop: 2 
  },
  linethrough: {
    marginTop: 20,
    marginBottom: 10,
    borderWidth: 3,
    borderColor: '#eeeeee',
  },
})
