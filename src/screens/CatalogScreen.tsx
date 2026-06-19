// src/screens/Screen2.tsx
import React from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  FlatList
} from "react-native";
import { Colors } from "../constants/colors";

// Datos expandidos según tu pantalla de Catálogo de Figma
const catalogData = [
  { id: "1", title: "Galaxy Z Pro", price: "$1199", storage: "256GB", ram: "12GB", battery: "5000mAh", performance: "95/100", tag: "Mejor rendimiento" },
  { id: "2", title: "iPhone 15 Max", price: "$1299", storage: "512GB", ram: "8GB", battery: "4800mAh", performance: "92/100", tag: "Mayor almacenamiento" },
];

export default function Screen2({ route, navigation }: any) {
  // Captura un ítem si se presionó desde el Home, de lo contrario muestra el catálogo general
  const { selectedItem } = route.params ?? {};

  return (
    <View style={styles.mainContainer}>
      {/* Barra de Navegación Superior / Header del Catálogo */}
      <View style={styles.topBar}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Text style={styles.backButtonText}>←</Text>
        </TouchableOpacity>
        <Text style={styles.catalogTitle}>Catálogo</Text>
      </View>

      {/* Selector de Categorías (Pestañas) */}
      <View style={styles.tabContainer}>
        <TouchableOpacity style={[styles.tab, styles.activeTab]}>
          <Text style={styles.activeTabText}>Todos</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.tab}>
          <Text style={styles.tabText}>📱 Teléfonos</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.tab}>
          <Text style={styles.tabText}>💻 Laptops</Text>
        </TouchableOpacity>
      </View>

      {/* Lista del Catálogo */}
      <FlatList
        data={catalogData}
        numColumns={2}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
        renderItem={({ item }) => {
          // Resalta si este ítem fue el seleccionado desde la pantalla anterior
          const isHighlighted = selectedItem?.id === item.id;

          return (
            <View style={[styles.catalogCard, isHighlighted && styles.highlightedBorder]}>
              {/* Contenedor imagen simulación */}
              <View style={styles.cardImageSection}>
                <View style={styles.deviceTypeBadge}><Text style={styles.badgeIcon}>📱</Text></View>
                <View style={styles.priceBadge}><Text style={styles.priceBadgeText}>{item.price}</Text></View>
              </View>

              {/* Información del Dispositivo */}
              <View style={styles.cardBody}>
                <Text style={styles.deviceTitle}>{item.title}</Text>

                {/* Grid de Especificaciones Técnicas */}
                <View style={styles.specGrid}>
                  <View style={styles.specItem}>
                    <Text style={styles.specLabel}>💾 Almacenamiento</Text>
                    <Text style={styles.specValue}>{item.storage}</Text>
                  </View>
                  <View style={styles.specItem}>
                    <Text style={styles.specLabel}>🧠 RAM</Text>
                    <Text style={styles.specValue}>{item.ram}</Text>
                  </View>
                  <View style={styles.specItem}>
                    <Text style={styles.specLabel}>🔋 Batería</Text>
                    <Text style={styles.specValue}>{item.battery}</Text>
                  </View>
                  <View style={styles.specItem}>
                    <Text style={styles.specLabel}>⚡ Rendimiento</Text>
                    <Text style={styles.specValue}>{item.performance}</Text>
                  </View>
                </View>

                {/* Barra decorativa de color morado */}
                <View style={styles.accentBar} />

                {/* Botón de Etiqueta Destacada */}
                <View style={styles.tagContainer}>
                  <Text style={styles.tagText}>{item.tag}</Text>
                </View>
              </View>
            </View>
          );
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  mainContainer: { flex: 1, backgroundColor: Colors.background },
  topBar: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingTop: 20, paddingBottom: 12, backgroundColor: Colors.background },
  backButton: { backgroundColor: '#fff', width: 40, height: 40, borderRadius: 12, justifyContent: 'center', alignItems: 'center', elevation: 2, shadowColor: '#000', shadowOpacity: 0.05 },
  backButtonText: { fontSize: 20, fontWeight: 'bold', color: Colors.primary },
  catalogTitle: { fontSize: 24, fontWeight: 'bold', color: Colors.primary, marginLeft: 16 },
  tabContainer: { flexDirection: 'row', paddingHorizontal: 16, marginBottom: 16, backgroundColor: '#fff', paddingVertical: 10, borderRadius: 16, marginHorizontal: 16, elevation: 1 },
  tab: { flex: 1, paddingVertical: 8, alignItems: 'center', borderRadius: 12 },
  activeTab: { backgroundColor: Colors.primary },
  activeTabText: { color: '#fff', fontWeight: 'bold' },
  tabText: { color: Colors.textLight, fontWeight: '600', fontSize: 13 },
  listContainer: { paddingHorizontal: 8, paddingBottom: 24 },
  catalogCard: { flex: 0.5, backgroundColor: '#fff', margin: 8, borderRadius: 20, overflow: 'hidden', elevation: 3, shadowColor: '#000', shadowOpacity: 0.05 },
  highlightedBorder: { borderColor: Colors.secondary, borderWidth: 2 },
  cardImageSection: { height: 120, backgroundColor: '#F1F5F9', padding: 8, justifyContent: 'space-between', flexDirection: 'row' },
  deviceTypeBadge: { backgroundColor: '#fff', width: 24, height: 24, borderRadius: 12, justifyContent: 'center', alignItems: 'center' },
  badgeIcon: { fontSize: 12 },
  priceBadge: { backgroundColor: Colors.primary, paddingHorizontal: 8, paddingVertical: 4, borderRadius: 12, height: 22 },
  priceBadgeText: { color: '#fff', fontSize: 10, fontWeight: 'bold' },
  cardBody: { padding: 12 },
  deviceTitle: { fontSize: 15, fontWeight: 'bold', color: Colors.text, marginBottom: 8 },
  specGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  specItem: { width: '48%', marginBottom: 8 },
  specLabel: { fontSize: 9, color: Colors.textLight },
  specValue: { fontSize: 11, fontWeight: 'bold', color: Colors.primary, marginTop: 2 },
  accentBar: { height: 4, backgroundColor: Colors.primary, borderRadius: 2, marginVertical: 8 },
  tagContainer: { backgroundColor: '#F5F3FF', paddingVertical: 6, borderRadius: 10, alignItems: 'center', borderWidth: 1, borderColor: '#DDD6FE' },
  tagText: { color: Colors.primary, fontSize: 10, fontWeight: 'bold' }
});