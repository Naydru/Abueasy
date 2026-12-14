// ==================================================
// IMPORTACIONES
// ==================================================

// Importamos React y Hooks
import React, {useState} from 'react';

// Importamos componentes de React Native
import {
    View,             // Es un contenedor para otros componentes
    Text,             // Permite mostrar texto
    StyleSheet,       // Permite crear los estilos
    TextInput,        // Permite crear cajas de texto
    Pressable,        // Permite crear botones dinamicos
    Alert             // Manda mnesajes de alerta al usuario
} from 'react-native';


// ==================================================
// COMPONENTE PRINCIPAL
// ==================================================

export default function PinScreen({ navigation }) {

// --VERIFICACION DE PIN--

    // PIN capturado por el usuario
    const [pin, setPin] = useState('');

    // PIN administrador temporal
    const PIN_ADMIN = '1234';


    // Validar PIN ingresado
    const validarPin = () => {

        // Verificar si coincide
        if (pin === PIN_ADMIN) {

            // Limpiar campo
            setPin('');

            // Navegar a configuración
            navigation.replace(
                'Configuracion'
            );

        }

        // PIN incorrecto
        else {

            Alert.alert(
                'PIN incorrecto.'
            );

            setPin('');

        }

    };

// ==================================================
// INTERFAZ
// ==================================================

    return (

        <View style={styles.container}>

            {/*--Titulo--*/}
            <Text style={styles.titulo}>
                Acceso Administrativo
            </Text>

            {/*--Descripción--*/}
            <Text style={styles.descripcion}>
                Ingrese el PIN para acceder a la configuracion
            </Text>

            {/*--Campo PIN--*/}
            <TextInput

                style={styles.input}

                placeholder="Ingrese PIN"

                value={pin}

                onChangeText={setPin}

                keyboardType="numeric"

                secureTextEntry={true}

                maxLength={4}

            />

            {/*--Boton Entrar--*/}
            <Pressable

                style={styles.botonEntrar}

                onPress={validarPin}

            >

                <Text style={styles.textoBoton}>
                    Entrar
                </Text>

            </Pressable>

            {/*--Boton Cancelar--*/}
            <Pressable

                style={styles.botonCancelar}

                onPress={() =>
                    navigation.goBack()
                }

            >

                <Text style={styles.textoBoton}>
                    Cancelar
                </Text>

            </Pressable>

        </View>

    );

}


// ==================================================
// ESTILOS
// ==================================================

const styles = StyleSheet.create({

    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#F4F8FC',
        padding: 20
    },

    titulo: {
        fontSize: 30,
        fontWeight: 'bold',
        marginBottom: 15
    },

    descripcion: {
        fontSize: 18,
        textAlign: 'center',
        marginBottom: 30
    },

    input: {
        width: '80%',
        backgroundColor: 'white',
        borderRadius: 15,
        padding: 15,
        fontSize: 24,
        textAlign: 'center',
        marginBottom: 25,
        borderWidth: 1,
        borderColor: '#D0D0D0'
    },

    botonEntrar: {
        width: '80%',
        backgroundColor: '#57C785',
        padding: 18,
        borderRadius: 15,
        marginBottom: 15
    },

    botonCancelar: {
        width: '80%',
        backgroundColor: '#F45A5A',
        padding: 18,
        borderRadius: 15
    },

    textoBoton: {
        color: 'white',
        fontSize: 22,
        fontWeight: 'bold',
        textAlign: 'center'
    }

});