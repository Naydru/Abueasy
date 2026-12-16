// ==================================================
// IMPORTACIONES
// ==================================================

// Importamos React
import React from 'react';

// Importamos componentes de React Native
import {
    View,            // Es un contenedor para otros componentes
    Text,            // Permite mostrar texto
    StyleSheet,       // Permite crear los estilos
    Pressable,
    Alert
} from 'react-native';

// Importamos la configuración global de fuente
import { useFont } from '../context/FontContext';

// ==================================================
// COMPONENTE PRINCIPAL
// ==================================================

export default function ConfiguracionFuenteScreen() {

    // Recuperamos la preferencia, la funcion y la escala fuente
    const {tamanoFuente,cambiarFuente,escalaFuente} = useFont();


    // Funcion para guardar el tamaño seleccionado
    const seleccionarTamano = async (tamano) => {

        // Guardamos la preferencia
        const guardado = await cambiarFuente(tamano);

        if (guardado) {

            Alert.alert(
                'El tamaño de fuente se actualizo correctamente.'
            );

        } else {

            Alert.alert(
                'Error',
            );

        }

    };


// ==================================================
// INTERFAZ
// ==================================================

    return (

        <View style={styles.container}>

            {/*--Título principal--*/}
            <Text style={styles.titulo}>
                Tamaño de Fuente
            </Text>

            {/*--Explicacion--*/}
            <Text style={styles.descripcion}>
                Seleccione el tamaño de letra
                para Abueasy.
            </Text>

            {/*--Opcion normal--*/}
            <Pressable
                style={[
                    styles.boton,
                    tamanoFuente === 'normal' && styles.seleccionado
                ]}
                onPress={() => seleccionarTamano('normal')}
            >

                <Text style={[styles.textoBoton, { fontSize: 20 }]}>
                    Normal
                </Text>

            </Pressable>

            {/*--Opcion grande--*/}
            <Pressable
                style={[
                    styles.boton,
                    tamanoFuente === 'grande' && styles.seleccionado
                ]}
                onPress={() => seleccionarTamano('grande')}
            >

                <Text style={[styles.textoBoton, { fontSize: 25 }]}>
                    Grande
                </Text>

            </Pressable>

            {/*--Opcion extra grande--*/}
            <Pressable
                style={[
                    styles.boton,
                    tamanoFuente === 'extraGrande' && styles.seleccionado
                ]}
                onPress={() => seleccionarTamano('extraGrande')}
            >

                <Text style={[styles.textoBoton, { fontSize: 30 }]}>
                    Extra Grande
                </Text>

            </Pressable>

            {/*--Opcion seleccionada--*/}
            <Text style={[styles.mensaje, {fontSize: 18 * escalaFuente}]}>
                Tamaño actual: {
                    tamanoFuente === 'extraGrande'
                        ? 'Extra grande'
                        : tamanoFuente === 'grande'
                            ? 'Grande'
                            : 'Normal'
                }
            </Text>

        </View>

    );

}


// ==================================================
// ESTILOS
// ==================================================

const styles = StyleSheet.create({

    container: {
        flex: 1,
        backgroundColor: '#F4F8FC',
        padding: 20,
        alignItems: 'center'
    },

    titulo: {
        fontSize: 30,
        fontWeight: 'bold',
        color: '#003366',
        textAlign: 'center',
        marginBottom: 20
    },

    descripcion: {
        fontSize: 19,
        textAlign: 'center',
        color: '#333333',
        marginBottom: 30
    },

    boton: {
        width: '100%',
        minHeight: 85,
        backgroundColor: '#4A9BFF',
        padding: 15,
        borderRadius: 18,
        marginBottom: 18,
        justifyContent: 'center',
        alignItems: 'center'
    },

    seleccionado: {
        backgroundColor: '#1769AA',
        borderWidth: 3,
        borderColor: '#003366'
    },

    textoBoton: {
        color: 'white',
        fontWeight: 'bold',
        textAlign: 'center'
    },

    mensaje: {
        fontSize: 18,
        marginTop: 15,
        color: '#003366',
        textAlign: 'center'
    }

});