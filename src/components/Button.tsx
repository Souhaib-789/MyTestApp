import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { Colors } from '../utilities/colors';


interface ButtonProps {
    title: string;
    onPress?: () => void;
    style?: object;
    textStyle?: object;
    disabled?: boolean;
    leftIcon?: React.ReactNode;
    rightIcon?: React.ReactNode;
}

const Button = ({title, onPress, style, textStyle, disabled, leftIcon, rightIcon } : ButtonProps) => {

    return (
        <TouchableOpacity
            onPress={onPress}
            style={[styles.button, { ...style }]}
            disabled={disabled}>

            {
                leftIcon && leftIcon
            }

            <Text
                style={[
                    styles.button_text,
                    {
                        ...textStyle,

                    },
                ]}>
                {title}
            </Text>


            {
                rightIcon && rightIcon
            }

        </TouchableOpacity>
    );
};
export default Button;
const styles = StyleSheet.create({
    button: {
        borderRadius: 10,
        width: '100%',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 10,
        gap: 8,
        backgroundColor: Colors.Green
    },
    button_text: {
        fontSize: 14,
        color: Colors?.WHITE,
    },
});
