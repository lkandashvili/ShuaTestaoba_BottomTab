import { StyleSheet, Text, View, Alert, TouchableOpacity } from 'react-native'
import React, { useState } from 'react'
import { useFavourites } from "./context/FavouritesContext";

const alert = () => {

const [pressed, setPressed] = useState(false)

const customAlert = () => {
    Alert.alert(
        'სათაური',
        "რამერუმე რამერუმე",
        [
            {text: 'გაუქმება', style:'cancel', onPress: ()=> console.log('გაუქმდა გაუქმდა')},
            {text: 'თანხმობა', onPress: ()=> console.log('ვეთანხმები')},
            {text: 'წაშლა', style:'destructive', onPress: ()=> console.log('წაიშალა')},
        ]
    )
}

  return (
    <View style={styles.center}>
      <TouchableOpacity onPress={customAlert} style={styles.alertstyle}>
        <Text style={{justifyContent:"center", alignitems:"center"}}>alert</Text>
      </TouchableOpacity>
    </View>
  )
}

export default alert

const styles = StyleSheet.create({

    center: {
        flex:1,
        justifyContent:"center",
        alignItems:"center",
    },

    alertstyle: {
        width:"10%",
        height:"3%",
        backgroundColor:"grey",
    },
})