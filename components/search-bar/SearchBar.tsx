import React from 'react'
import { StyleSheet, Text, View } from 'react-native'

export default function SearchBar() {
  return (
    <View>
      <Text style={styles.text}>SearchBar</Text>
    </View>
  )
}

const styles = StyleSheet.create({
    text:{
        backgroundColor:'rgba(240, 230, 240, 1)',
        borderRadius:10,
        margin:10,
        padding:10,
    }
})