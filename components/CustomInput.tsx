// KampusPost/components/CustomInput.tsx
import React from 'react';
import { TextInput, StyleSheet, TextInputProps } from 'react-native';

// Bileşenin alacağı props tiplerini tanımlama
interface CustomInputProps extends TextInputProps {
  // TextInput'un tüm props'larını miras alıyoruz (placeholder, onChangeText vb.)
  // Gerekirse özel bir prop eklenebilir, şimdilik gerek yok.
}

const CustomInput: React.FC<CustomInputProps> = (props) => {
  return (
    <TextInput
      style={styles.input}
      {...props} // Gelen tüm props'ları (placeholder, value, onChangeText vb.) TextInput'a aktar
    />
  );
};

const styles = StyleSheet.create({
  input: {
    height: 50,
    borderColor: '#ccc',
    borderWidth: 1,
    marginBottom: 15,
    paddingHorizontal: 10,
    borderRadius: 5,
    backgroundColor: '#fff',
    width: '100%',
  },
});

export default CustomInput;