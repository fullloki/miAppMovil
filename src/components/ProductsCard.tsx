import React from 'react';
import { useNavigation } from '@react-navigation/native';

import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';

import { Product } from '../types/Product';

interface Props {
  item: Product;
}

const ProductCard = ({ item }: Props) => {
  const navigation = useNavigation<any>();
  
  return (
    
<TouchableOpacity
 onPress={() => navigation.navigate("Screen2", { product: item })}
>
      <View style={styles.card}>

      <View style={styles.priceTag}>
        <Text style={styles.priceText}>
          {item.price}
        </Text>
      </View>

      <Image
        source={{ uri: item.image }}
        style={styles.image}
      />

      <Text style={styles.name}>
        {item.name}
      </Text>

      <View style={styles.ratingContainer}>

        <View
          style={[
            styles.ratingBar,
            {
              width: `${item.rating}%`,
            },
          ]}
        />

        <Text style={styles.rating}>
          {item.rating}
        </Text>

      </View>
    </View>
  </TouchableOpacity>
  )
};

export default ProductCard;

const styles = StyleSheet.create({
  card: {
    width: 120,
    backgroundColor: '#FFF',
    borderRadius: 18,
    padding: 10,
    marginBottom: 10,
    marginRight: 12,
    elevation: 3,
  },

  image: {
    width: '100%',
    height: 110,
    borderRadius: 12,
  },

  name: {
    marginTop: 10,
    fontWeight: 'bold',
    fontSize: 14,
  },

  priceTag: {
    position: 'absolute',
    top: 10,
    right: 10,
    zIndex: 10,
    backgroundColor: '#A855F7',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
  },

  priceText: {
    color: '#FFF',
    fontSize: 12,
    fontWeight: 'bold',
  },

  ratingContainer: {
    marginTop: 10,
  },

  ratingBar: {
    height: 5,
    backgroundColor: '#C026D3',
    borderRadius: 10,
  },

  rating: {
    marginTop: 4,
    color: '#7C3AED',
    fontWeight: 'bold',
    fontSize: 12,
    alignSelf: 'flex-end',
  },
});