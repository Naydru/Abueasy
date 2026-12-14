// ==================================================
// IMPORTACIONES
// ==================================================

// Importamos React
import React from 'react';

// Importamos componentes de React Native
import {
    View,             // Es un contenedor para otros componentes
    Text,             // Permite mostrar texto
    StyleSheet,       // Permite crear los estilos
    Pressable         // Permite crear botones dinamicos
} from 'react-native';


// ==================================================
// COMPONENTE PRINCIPAL
// ==================================================

export default function ConfiguracionScreen({ navigation }) {

    
    // ==================================================
    // INTERFAZ
    // ==================================================
    return (

        <View style={styles.container}>

            {/*--Titulo--*/}
            <Text style={styles.titulo}>
                Configuración
            </Text>


            {/*--Boton Administracion de contactos--*/}
            <Pressable
                style={styles.opcion}
                onPress={() =>
                    navigation.navigate(
                        'ConfiguracionContactos'
                    )
                }
            >

                <Text style={styles.textoOpcion}>
                    Contactos Favoritos
                </Text>

            </Pressable>


            {/*--Boton Administracion de aplicaciones favoritas--*/}
            <Pressable
                style={styles.opcion}
                onPress={() => navigation.navigate('ConfiguracionAplicaciones')}
            >
                <Text style={styles.textoOpcion}>
                    Aplicaciones
                </Text>
            </Pressable>


            {/*--Boton Administracion de documentos--*/}
            <Pressable
                style={styles.opcion}
                onPress={() =>
                    navigation.navigate('ConfiguracionDocumentos')
                }
            >
                <Text style={styles.textoOpcion}>
                    Documentos
                </Text>
            </Pressable>


            {/*--Boton Administracion de tamaño de fuente--*/}
            <Pressable
                style={styles.opcion}
                onPress={() => navigation.navigate('ConfiguracionFuente')}
            >
                <Text style={styles.textoOpcion}>
                    Tamaño de Fuente
                </Text>
            </Pressable>


            {/*--Boton Administracion de tema y contraste (futuro)*/}
            <Pressable
                style={styles.opcion}
            >

                <Text style={styles.textoOpcion}>
                    Tema y contraste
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
        backgroundColor: '#F4F8FC',
        alignItems: 'center',
        paddingTop: 40,
        paddingHorizontal: 20
    },

    titulo: {
        fontSize: 32,
        fontWeight: 'bold',
        marginBottom: 30
    },

    opcion: {
        width: '100%',
        backgroundColor: '#4A9BFF',
        padding: 20,
        borderRadius: 20,
        marginBottom: 15
    },

    textoOpcion: {
        color: 'white',
        fontSize: 24,
        fontWeight: 'bold',
        textAlign: 'center'
    }

});