import { Alert, Button, StyleSheet, Switch, Text, TextInput, View } from 'react-native'
import React, { use, useEffect, useState } from 'react'

export default function FormularioScreen() {

    const [ocultar, setocultar] = useState(false)
    const [nombre, setnombre] = useState("")
    const [edad, setedad] =useState(0)
    const [profesion, setprofesion] = useState ("")

    useEffect(()=>{
        if(isNaN (edad)){
            setedad(0)
        }
    // se determina lo del useefect[]
    }, [edad])

    function calcular(){
        let salario=0;

        if(edad < 25){
            salario=500
        }else if(edad <=25 && edad <=50 ){
            salario=1100
        }else{
            (edad > 50)
            salario=1500
        }

        if(profesion == "programador"){
            salario += 300
        }else if (profesion == "medico"){
            salario += salario * 0.15;
        }
        Alert.alert(
            "Otra profesion no tiene bono",
            `Nombre: ${nombre}\nSalario: $${salario.toFixed(2)}`
        );
            
            
        }


        function limpiar(){
            setnombre(""),
            setedad(0),
            setprofesion("")
        }



    return (
        <View>
            <Text>FormularioScreen</Text>
            <TextInput
                placeholder='Ingresa Nombre'
                style={styles.input} 
                onChangeText={setnombre}
                value={nombre}/>

            <TextInput
                placeholder='Ingresa Edad'
                style={styles.input} 
                onChangeText={(texto)=> setedad(+texto)}
                value={edad.toString()}
                keyboardType='numeric'/>


            <TextInput
                placeholder='Ingresa Profesion'
                style={styles.input} />

            <View>
                <Text>Experiencia</Text>
                <Switch
                    value={ocultar}
                    onChange={()=> setocultar(!ocultar )} />
                
            </View>
            {
                ocultar == true
                //si tiene experiencia
                ?<TextInput 
                placeholder='Cuenta tu experiencia'
                multiline={true}
                style={{width: "80%", height:100, backgroundColor:"#666"}}>Ver</TextInput>
                
                //caso contrario 
                :<Text>No Dispone Experiencia</Text>
            }

            <Button
                title='calcular'
                onPress={calcular}
                color={"green"} />

        </View>
    )
}

const styles = StyleSheet.create({
    input: {
    width: '85%',
    height: 50,
    backgroundColor: '#e4b7d9',
    borderWidth: 1,
    borderColor: '#724caf',
    borderRadius: 10,
    paddingHorizontal: 15,
    fontSize: 16,
    marginVertical: 10,
    elevation: 4,

    },

    container: {
        flex: 1,
        backgroundColor: '#d9a8fa',
        alignItems: 'center',
        justifyContent: 'center',
    },

})