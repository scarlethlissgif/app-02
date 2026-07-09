import { useState } from 'react'
import { Alert, Image, ImageBackground, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'


export default function ImcScreen() {
    const [peso, setpeso] = useState(0)
    const[altura, setaltura]=useState(0)

    //calcular el imc
    function calcular(){
        const imc = peso / (altura * altura);

    let estado = "";

    if (imc < 18.5) {
        estado = "Bajo peso";
    } else if (imc >= 18.5 && imc <= 24.9) {
        estado = "Peso saludable";
    } else if (imc >= 25 && imc <= 29.9) {
        estado = "Sobrepeso";
    } else {
        estado = "Obesidad";
    }

    Alert.alert(
        "RESULTADO",
        "IMC: " + imc.toFixed(2) + "\nEstado: " + estado
    );

    }


    return (
        <ImageBackground
            source={{ uri: "https://4kwallpapers.com/images/walls/thumbs_2t/25401.jpg" }}
            style={styles.container}>
            <TextInput
                placeholder='Ingresa peso en kg'
                style={styles.input} 
                onChangeText={(texto)=>setpeso( +texto)}/>

            <TextInput
                placeholder='Ingresa altura en m'
                style={styles.input} 
                onChangeText={(texto)=>setaltura( +texto)}/>

            <TouchableOpacity
            onPress={calcular}
            style={styles.btn}>
                <View style={{flexDirection:"row-reverse"}}>
                <Text style={{fontSize:25}}>CALCULAR</Text>
                <Image 
                style={styles.img}
                source={require("../assets/images/broccoli.png")}/>
                </View>
            </TouchableOpacity>


        </ImageBackground>
    )
}

const styles = StyleSheet.create({
    btn:{
        backgroundColor:"#ffffff",
        width:"50%",
        height:80

    },
    img:{
        width:60,
        height:60
    },
    input:{
        backgroundColor:"rgb(210, 189, 236)",
        fontSize:40,
        width:"80%",
        height:70,
        margin:5,
        borderBlockColor:"#9d01f7",
        borderWidth:2,
        borderRadius:60,
        paddingHorizontal:20

    },
    container: {
        justifyContent: 'center',
        backgroundColor: '#666',
        flex: 1,
        alignItems: 'center'

    }
})