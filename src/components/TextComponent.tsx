import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { Colors } from '../utilities/colors'


interface TextProps{
    numberOfLines?: number;
    style?: object;
    text: string | number;
}


const TextComponent = ({numberOfLines , style, text} : TextProps ) => {
    return (
        <Text
            numberOfLines={numberOfLines}
            style={[styles.text, style]}
            allowFontScaling={false}>
            {text}
        </Text>
    )
}

export default TextComponent

const styles = StyleSheet.create({
    text: {
        fontSize: 18,
        color: Colors.BLACK,
    },
})