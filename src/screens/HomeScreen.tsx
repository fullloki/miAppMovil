/*import React from 'react';
import { View, Text } from 'react-native';
import { styles } from './Style';

export default function HomeScreen({ route }: any) {
  const { email } = route.params;
return (
<View style={styles.container}>
<Text style={styles.text}>Bienvenido</Text>
<Text style={styles.text}>{email}</Text>
</View>
);
}*/
import React from 'react';

import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  FlatList,
} from 'react-native';

import ActionCard from '../components/ActionCard';
import ProductCard from '../components/ProductsCard';

import {
  phones,
  laptops,
} from '../data/products';

const HomeScreen = () => {
  return (
    <ScrollView style={styles.container}>

      <Text style={styles.logo}>
        TechCompare
      </Text>

      <View style={styles.line} />

      <Text style={styles.subtitle}>
        Compara y elige el mejor dispositivo
      </Text>

      <View style={styles.actionsContainer}>

        <ActionCard
          title="Comparar"
          subtitle="dispositivos"
          icon="⌘"
          color="#A855F7"
          toScreen="#"
        />

        <ActionCard
          //onPress={() => navigation.navigate("Screen2")}
          title="Ver catálogo"
          subtitle="completo"
          icon="💻"
          color="#6366F1"
          toScreen="CatalogScreen"
        />
      </View>

      <Text style={styles.sectionTitle}>
        📱 Teléfonos destacados
      </Text>

      <FlatList
        data={phones}
        horizontal
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          
          <ProductCard item={item} />
        )}
        showsHorizontalScrollIndicator={false}
      />  


      <Text style={styles.sectionTitle}>
        💻 Laptops destacadas
      </Text>

      <FlatList
        data={laptops}
        horizontal
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <ProductCard item={item} />
        )}
        showsHorizontalScrollIndicator={false}
      />

    </ScrollView>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F0FF',
    padding: 20,
  },

  logo: {
    fontSize: 38,
    fontWeight: 'bold',
    color: '#7C3AED',
    marginTop: 40,
  },

  line: {
    height: 3,
    width: 200,
    backgroundColor: '#EC4899',
    marginVertical: 10,
    borderRadius: 20,
  },

  subtitle: {
    color: '#555',
    marginBottom: 30,
  },

  actionsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 30,
  },

  sectionTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 15,
    marginTop: 20,
    color: '#222',
  },
});