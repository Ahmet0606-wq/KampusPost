// components/CustomInput.tsx
import React from 'react';
import { View, TextInput, StyleSheet } from 'react-native';

interface CustomInputProps {
  value: string;
  setValue: (text: string) => void;
  placeholder: string;
  secureTextEntry?: boolean;
}

const CustomInput = ({ value, setValue, placeholder, secureTextEntry }: CustomInputProps) => {
  return (
    <View style={styles.container}>
      <TextInput 
        value={value}
        onChangeText={setValue} // <-- BU SATIR ÇOK ÖNEMLİ! Yazılanı state'e aktarır.
        placeholder={placeholder}
        style={styles.input}
        secureTextEntry={secureTextEntry}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'white',
    width: '100%',
    borderColor: '#e8e8e8',
    borderWidth: 1,
    borderRadius: 5,
    paddingHorizontal: 10,
    marginVertical: 5,
  },
  input: {
    height: 50, // Yükseklik verelim ki tıklanabilir alan artsın
    paddingVertical: 10,
  },
});

export default CustomInput;