import React from 'react';
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
} from 'react-native';

import roundabrefi from '../assets/roundabrefi.jpg';
import roundcheezy from '../assets/roundcheezy.jpg';
import roundkfc from '../assets/roundkfc.png';
import roundmelcom from '../assets/roundmelcom.jpg';
import roundpizzahut from '../assets/roundpizzahut.png';
import kokoking from '../assets/kokoking.jpg';
import aduanipa from '../assets/aduanipa.jpg';
import waakye from '../assets/waakye.jpg';
import pizza from '../assets/pizza.jpg';
import noodles from '../assets/noodles.jpg';

const categories = [
  { name: 'Aduanipa', image: aduanipa },
  { name: 'Mr Wok', image: noodles },
  { name: 'KFC', image: roundkfc },
  { name: 'Cheezy Pizza', image: roundcheezy },
  { name: 'Pizza Hut', image: roundpizzahut },
];

const featuredItems = [
  {
    id: 1,
    title: 'Aduanipa Check Chek - East Legon',
    delivery: 'Free | 10 - 20 min',
    rating: 4.4,
    ratingCount: 27,
   // discount: '25% off & free delivery',
    image: noodles,
  },
  {
    id: 2,
    title: 'Koko King Express - East Legon',
    delivery: 'Free | 10 - 20 min',
    rating: 4.4,
    ratingCount: 27,
    //discount: '30% off & Free Delivery',
    image: kokoking,
  },
];

const handpickedItems = [
  {
    id: 3,
    title: 'Koko King  - East Legon',
    delivery: 'Free | 10 - 20 min',
    rating: 4.4,
    ratingCount: 27,
    //discount: '30% off & Free Delivery',
    image: pizza,
  },
  {
    id: 4,
    title: 'Koko King  - East Legon',
    delivery: 'Free | 10 - 20 min',
    rating: 4.4,
    ratingCount: 27,
   // discount: '30% off & Free Delivery',
    image: kokoking,
  },
];

// Additional items for vertical sections after referral banner
const moreFeaturedItems = [
  {
    id: 5,
    title: 'Aduanipa Check Chek - East Legon',
    delivery: 'Free | 15 - 25 min',
    rating: 4.6,
    ratingCount: 89,
   // discount: '20% off first order',
    image: aduanipa,
  },
  {
    id: 6,
    title: 'Cheezy Pizza Palace - East Legon',
    delivery: 'Free | 20 - 30 min',
    rating: 4.3,
    ratingCount: 156,
    //discount: 'Buy 1 Get 1 Free',
    image: roundcheezy,
  },
  {
    id: 7,
    title: 'Melcom Mart Express - Airport',
    delivery: 'Free | 25 - 35 min',
    rating: 4.2,
    ratingCount: 43,
    //discount: 'Free delivery over ₵50',
    image: noodles,
  },
];

const moreHandpickedItems = [
  {
    id: 8,
    title: 'Pizza Hut Delivery - Ring Road',
    delivery: 'Free | 18 - 28 min',
    rating: 4.5,
    ratingCount: 203,
    //discount: 'Family meal deal',
    image: roundcheezy,
  },
  {
    id: 9,
    title: 'Treats by Rich - Labone',
    delivery: 'Free | 12 - 22 min',
    rating: 4.7,
    ratingCount: 67,
    //discount: 'Weekend special',
    image: waakye,
  },
  {
    id: 10,
    title: 'Aduanipa Premium - Osu',
    delivery: 'Free | 30 - 40 min',
    rating: 4.4,
    ratingCount: 91,
    //discount: 'Premium package deal',
    image: aduanipa,
  },
];

export default function Home() {
  return (
    <SafeAreaView style={styles.container}>
      {/* Top Bar */}
      <View style={styles.topBar}>
        <View style={styles.locationContainer}>
          {/* Placeholder for location icon */}
          <View style={styles.locationIcon} />
          <Text style={styles.locationText}>JEAN AKA NELSON, Accra, Gh...</Text>
          {/* Placeholder for dropdown arrow */}
          <View style={styles.dropdownIcon} />
        </View>
        <TouchableOpacity style={styles.filterButton}>
          <Text style={styles.filterButtonText}>Filter</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.scrollView}>
        {/* Banner */}
        <TouchableOpacity style={styles.banner}>
          <Image source={require('../assets/top.png')} style={styles.bannerImage} />
        </TouchableOpacity>

         {/* Line through text */}
        <TouchableOpacity style={styles.linethrough}></TouchableOpacity>

        {/* Explore Section */}
        <Text style={styles.sectionTitle}>Explore</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoriesScroll}>
          {categories.map((cat, index) => (
            <TouchableOpacity key={index} style={styles.categoryItem}>
              <Image source={cat.image} style={styles.categoryImage} />
              <Text style={styles.categoryText}>{cat.name}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

         {/* Line through text */}
         <TouchableOpacity style={styles.linethrough}></TouchableOpacity>

        {/* Featured Section */}
        <Text style={styles.sectionTitle}>Featured 🌟</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.cardsScroll}>
          {featuredItems.map(item => (
            <View key={item.id} style={styles.card}>
              <Image source={item.image} style={styles.cardImage} resizeMode="cover" />
              {/* <View style={styles.discountBadge}>
                <Text style={styles.discountText}>{item.discount}</Text>
              </View> */}
              <Text style={styles.cardTitle}>{item.title}</Text>
<View style={styles.cardDeliveryContainer}>
              <Text style={styles.cardDelivery}>{item.delivery}</Text>
              <View style={styles.ratingContainer}>
                <Text style={styles.star}>⭐</Text>
                <Text style={styles.ratingText}>
                  {item.rating}({item.ratingCount})
                </Text>
                </View>
              </View>
            </View>
          ))}
        </ScrollView>

         {/* Line through text */}
         <TouchableOpacity style={styles.linethrough}></TouchableOpacity>



        {/* Handpicked Section */}
        <Text style={styles.sectionTitle}>Handpicked for you 💚</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.cardsScroll}>
          {handpickedItems.map(item => (
            <View key={item.id} style={styles.card}>
              <Image source={item.image} style={styles.cardImage} resizeMode="cover" />
              {/* <View style={styles.discountBadge}>
                <Text style={styles.discountText}>{item.discount}</Text>
              </View> */}
              <Text style={styles.cardTitle}>{item.title}</Text>
              <Text style={styles.cardDelivery}>{item.delivery}</Text>
              <View style={styles.ratingContainer}>
                <Text style={styles.star}>⭐</Text>
                <Text style={styles.ratingText}>
                  {item.rating}({item.ratingCount})
                </Text>
              </View>
            </View>
          ))}
        </ScrollView>


         {/* Line through text */}
         <TouchableOpacity style={styles.linethrough}></TouchableOpacity>

        {/* Referral Banner */}
        <TouchableOpacity style={styles.referralBanner}>
          <Image source={require('../assets/referral.jpg')} style={styles.referralImage} />
        </TouchableOpacity>

        {/* Line through text */}
        <TouchableOpacity style={styles.linethrough}></TouchableOpacity>

        {/* Additional Items Section */}
        <Text style={styles.sectionTitle}>More for you</Text>
        <ScrollView vertical showsVerticalScrollIndicator={false} style={styles.cardsScroll}>
          {[...moreFeaturedItems, ...moreHandpickedItems].map(item => (
            <View key={item.id} style={styles.cardOther}>
              <Image source={item.image} style={styles.cardImage} resizeMode="cover" />
              {/* <View style={styles.discountBadge}>
                <Text style={styles.discountText}>{item.discount}</Text>
              </View> */}
              <Text style={styles.cardTitle}>{item.title}</Text>
              <View style={styles.cardDeliveryContainer}>
                <Text style={styles.cardDelivery}>{item.delivery}</Text>
                <View style={styles.ratingContainer}>
                  <Text style={styles.star}>⭐</Text>
                  <Text style={styles.ratingText}>
                    {item.rating}({item.ratingCount})
                  </Text>
                </View>
              </View>
            </View>
          ))}
        </ScrollView>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    margin: 10,
  },
  locationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  locationIcon: {
    width: 20,
    height: 20,
    backgroundColor: '#000',
    borderRadius: 10,
    marginRight: 5,
  },
  locationText: {
    fontWeight: '600',
    maxWidth: 180,
  },
  dropdownIcon: {
    width: 12,
    height: 12,
    borderLeftWidth: 2,
    borderBottomWidth: 2,
    borderColor: '#000',
    transform: [{ rotate: '-45deg' }],
    marginLeft: 5,
  },
  filterButton: {
    backgroundColor: '#2f6f4e',
    paddingVertical: 6,
    paddingHorizontal: 15,
    borderRadius: 15,
  },
  filterButtonText: {
    color: '#fff',
    fontWeight: '600',
  },
  banner: {
    marginTop: 20,
    marginHorizontal: 10,
    marginBottom: 10,
    borderRadius: 10,
    overflow: 'hidden',
    position: 'relative',
    height: 60,
  },
  bannerImage: {
    width: '100%',
    height: '100%',
  },
  linethrough: {
    marginTop: 20,
    marginBottom: 10,
    borderWidth: 3,
    borderColor: '#eeeeee',
  },
  scrollView: {
    flex: 1,
    marginHorizontal: 10,
  },
  sectionTitle: {
    fontWeight: '700',
    fontSize: 16,
    marginVertical: 10,
  },
  categoriesScroll: {
    marginBottom: 10,
  },
  categoryItem: {
    marginRight: 20,
    alignItems: 'center',
  },
  categoryImage: {
    width: 60,
    height: 60,
    borderRadius: 30,
    marginBottom: 5,
  },
  categoryText: {
    fontWeight: '600',
    fontSize: 12,
  },
  cardsScroll: {
    marginBottom: 10,
  },
  card: {
    width: 280,
    marginRight: 15,
    marginLeft: 15,
    borderColor: '#ddd',
    borderRadius: 10,
    overflow: 'hidden',   
    height: 200,
    backgroundColor: '#fff',
  },
  cardImage: {
    width: '100%',
    height: 140,
  },
  cardOther: {
    marginTop: 20,
    marginBottom: 20,
    width: 340,
    marginRight: 15,
    marginLeft: 15,
    borderColor: '#ddd',
    borderRadius: 10,
    overflow: 'hidden',
    height: 200,
    backgroundColor: '#fff',
  },
  // discountBadge: {
  //   position: 'absolute',
  //   top: 5,
  //   left: 5,
  //   backgroundColor: '#f5d442',
  //   paddingHorizontal: 8,
  //   paddingVertical: 3,
  //   borderRadius: 10,
  // },
  // discountText: {
  //   fontSize: 10,
  //   fontWeight: '700',
  // },
  cardTitle: {
    fontWeight: '700',
    marginTop: 5,
    marginHorizontal: 5,
  },
  cardDelivery: {
    fontSize: 12,
    color: '#555',
    marginHorizontal: 5,
  },
  cardDeliveryContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 5,
    marginBottom: 5,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 75,
    marginBottom: 5,
  },
  star: {
    color: '#f5d442',
    marginRight: 5,
  },
  ratingText: {
    fontSize: 12,
    color: '#555',
  },
  referralBanner: {
    marginTop: 20,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 15,
    overflow: 'hidden',
    position: 'relative',
    height: 180,
  },
  referralImage: {
    width: '100%',
    height: '100%',
  },
});
