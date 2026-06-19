import React from 'react';
import { useNavigation } from '@react-navigation/native';

import {
  StyleSheet,
  Text,
  TouchableOpacity,
} from 'react-native';

interface Props {
  title: string;
  subtitle: string;
  icon: string;
  color: string;
  toScreen?: string;
}

const ActionCard = ({title,subtitle,icon,color,toScreen}: Props) => {
  const navigation = useNavigation<any>();
  return (
    <TouchableOpacity
      style={[
        styles.card,
        { borderColor: color },
      ]}
      onPress={() => navigation.navigate(toScreen)}
    >
      <Text
        style={[
          styles.icon,
          { color },
        ]}
      >
        {icon}
      </Text>

      <Text style={styles.title}>
        {title}
      </Text>

      <Text style={styles.subtitle}>
        {subtitle}
      </Text>
    </TouchableOpacity>
  );
};

export default ActionCard;

const styles = StyleSheet.create({
  card: {
    width: 150,
    height: 120,
    borderWidth: 1,
    borderRadius: 20,
    padding: 15,
    justifyContent: 'space-between',
    backgroundColor: '#F4F1FF',
  },

  icon: {
    fontSize: 28,
  },

  title: {
    fontWeight: 'bold',
    fontSize: 16,
    color: '#222',
  },

  subtitle: {
    color: '#8A8A8A',
    fontSize: 12,
  },
});