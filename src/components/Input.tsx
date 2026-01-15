import React from 'react';
import { View, TextInput, StyleSheet, TouchableOpacity, KeyboardTypeOptions } from 'react-native';
import { Colors } from '../utilities/colors';

interface InputProps{
    style?: object;
    leftIcon?: React.ReactNode;
    rightIcon?: React.ReactNode;
    onChangeText: (text: string) => void
    value: any;
    placeholder?: string;
    secureTextEntry?: boolean;
    maxLength?: number;
    keyboardType?: KeyboardTypeOptions;
    editable?: boolean

}

const Input = ({ style, leftIcon, rightIcon, onChangeText, value, placeholder, secureTextEntry, maxLength, keyboardType, editable }: InputProps) => {
    return (
        <View style={[styles.inputContainer, { ...style }]}>

            {
                leftIcon &&
                leftIcon
            }

            <TextInput
                style={[styles.input, { width: rightIcon ? '85%' : '92%', ...style }]}
                onChangeText={onChangeText}
                value={value}
                placeholder={placeholder}
                secureTextEntry={secureTextEntry}
                maxLength={maxLength}
                keyboardType={keyboardType}
                placeholderTextColor={Colors.placeholder}
                editable={editable}
            />

            {
                rightIcon &&
                rightIcon
            }

        </View>
    );
}

export default Input;

const styles = StyleSheet.create({
    inputContainer: {
        borderRadius: 8,
        width: '100%',
        marginVertical: 8,
        borderColor: Colors.InputBorder,
        borderWidth: 1,
        justifyContent: 'space-between',
        alignItems: 'center',
        flexDirection: 'row',
        height: 56,
        paddingHorizontal: 5,
        backgroundColor: Colors.Input
    },
    input: {
        color: Colors.BLACK,
        height: 56,
    }

});

