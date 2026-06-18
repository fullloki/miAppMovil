// src/screens/Screen1.tsx
import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  FlatList,
} from "react-native";
import ActionCard from '../components/ActionCard';
import ProductCard from '../components/ProductsCard';
import { Colors } from "../constants/colors"; 

// Datos extraídos exactamente de tu primera pantalla de Figma
const phonesData = [
  { id: "1", title: "Galaxy Z Pro", price: "$1199", rating: "95" },
  { id: "2", title: "iPhone 15 Max", price: "$1299", rating: "92" },
  { id: "3", title: "Pixel 8 Ultra", price: "$899", rating: "85" },
];

const laptopsData = [
  { id: "4", title: "MacBook Pro", price: "$2499" },
  { id: "5", title: "Dell XPS 15", price: "$1899" },
  { id: "6", title: "ASUS ROG", price: "$2199" },
];

export default function Screen1({ navigation }: any) {
  return (
    <ScrollView style={styles.container}>
      {/* Título de la App y Eslogan */}
      <View style={styles.centerContainer}>
        <Text style={styles.appTitle}>TechCompare</Text>
        <Text style={styles.subtitle}>Compara y elige el mejor dispositivo para ti</Text>
      </View>

      {/* Botones de Acceso Rápido superiores */}
      <View style={styles.menuGrid}>
        <TouchableOpacity style={[styles.menuButton, { backgroundColor: '#F5F3FF', borderColor: '#DDD6FE', borderWidth: 1 }]}>
          <Text style={[styles.menuIcon, { color: Colors.primary }]}>⇄</Text>
          <Text style={styles.menuTitle}>Comparar</Text>
          <Text style={styles.menuSubtitle}>dispositivos</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={[styles.menuButton, { backgroundColor: '#EFF6FF', borderColor: '#DBEAFE', borderWidth: 1 }]}
          onPress={() => navigation.navigate("Screen2")}
        >
          <Text style={[styles.menuIcon, { color: '#2563EB' }]}>💻</Text>
          <Text style={styles.menuTitle}>Ver catálogo</Text>
          <Text style={styles.menuSubtitle}>completo</Text>
        </TouchableOpacity>
      </View>

      {/* Sección: Teléfonos destacados */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionIcon}>📱</Text>
        <Text style={styles.sectionTitle}>Teléfonos destacados</Text>
      </View>

      <FlatList
        data={phonesData}
        horizontal
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.horizontalList}
        renderItem={({ item }) => (
          <TouchableOpacity 
            style={styles.deviceCard}
            onPress={() => navigation.navigate("Screen2", { selectedItem: item })}
          >
            <View style={styles.imagePlaceholder}>
              <View style={styles.priceTag}><Text style={styles.priceText}>{item.price}</Text></View>
            </View>
            <View style={styles.cardContent}>
              <Text style={styles.cardTitle}>{item.title}</Text>
              <View style={styles.ratingRow}>
                <View style={styles.progressBar} />
                <Text style={styles.ratingText}>{item.rating}</Text>
              </View>
            </View>
          </TouchableOpacity>
        )}
      />

      {/* Sección: Laptops destacadas */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionIcon}>💻</Text>
        <Text style={styles.sectionTitle}>Laptops destacadas</Text>
      </View>

      <FlatList
        data={laptopsData}
        horizontal
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.horizontalList}
        renderItem={({ item }) => (
          <TouchableOpacity 
            style={styles.deviceCard}
            onPress={() => navigation.navigate("Screen2", { selectedItem: item })}
          >
            <View style={styles.imagePlaceholder}>
              <View style={styles.priceTag}><Text style={styles.priceText}>{item.price}</Text></View>
            </View>
            <View style={styles.cardContent}>
              <Text style={styles.cardTitle}>{item.title}</Text>
            </View>
          </TouchableOpacity>
        )}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background, padding: 16 },
  centerContainer: { alignItems: 'center', marginTop: 20, marginBottom: 20 },
  appTitle: { fontSize: 36, fontWeight: 'bold', color: Colors.primary, letterSpacing: 0.5 },
  subtitle: { fontSize: 14, color: Colors.textLight, marginTop: 8, textAlign: 'center' },
  menuGrid: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 24 },
  menuButton: { flex: 0.48, borderRadius: 16, padding: 16, alignItems: 'center', justifyContent: 'center' },
  menuIcon: { fontSize: 24, marginBottom: 8 },
  menuTitle: { fontSize: 16, fontWeight: 'bold', color: Colors.text },
  menuSubtitle: { fontSize: 12, color: Colors.textLight, marginTop: 2 },
  sectionHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 12, marginTop: 8 },
  sectionIcon: { fontSize: 18, marginRight: 8 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', color: Colors.text },
  horizontalList: { paddingBottom: 16 },
  deviceCard: { backgroundColor: '#fff', borderRadius: 16, width: 140, marginRight: 14, overflow: 'hidden', elevation: 3, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 4 },
  imagePlaceholder: { height: 110, backgroundColor: '#E2E8F0', justifyContent: 'flex-start', alignItems: 'flex-end', padding: 8 },
  priceTag: { backgroundColor: Colors.primary, paddingHorizontal: 8, paddingVertical: 4, borderRadius: 12 },
  priceText: { color: '#fff', fontSize: 11, fontWeight: 'bold' },
  cardContent: { padding: 12 },
  cardTitle: { fontSize: 14, fontWeight: 'bold', color: Colors.text },
  ratingRow: { flexDirection: 'row', alignItems: 'center', marginTop: 8, justifyContent: 'space-between' },
  progressBar: { height: 6, backgroundColor: Colors.secondary, borderRadius: 3, flex: 0.75 },
  ratingText: { fontSize: 11, color: Colors.textLight, fontWeight: '600' }
});