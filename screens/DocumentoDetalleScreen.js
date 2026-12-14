// ==================================================
// IMPORTACIONES
// ==================================================

// Importamos React y hooks
import React, { useState } from 'react';

// Importamos Sharing para compartir archivos
import * as Sharing from 'expo-sharing';

// Importamos componentes de React Native
import {
    View,             // Es un contenedor para otros componentes
    Text,             // Permite mostrar texto
    StyleSheet,       // Permite crear los estilos
    Pressable,        // Permite crear botones dinamicos
    Image,            // Permite mostrar imagenes
    ScrollView,       // Permite hacer scroll en la pantalla
    Alert             // Manda mnesajes de alerta al usuario
} from 'react-native';


// ==================================================
// COMPONENTE PRINCIPAL
// ==================================================

export default function DocumentoDetalleScreen({ route }) {

    // Recuperamos el documento enviado desde DocumentosScreen
    const { documento } = route.params;

    // Controlamos si la imagen esta ampliada
    const [ampliado, setAmpliado] = useState(false);


    // Funcion para cambiar el tamaño de la imagen
    const cambiarZoom = () => {

        // Alternamos entre tamaño normal y ampliado
        setAmpliado(!ampliado);

    };

    // Funcion para compartir el documento seleccionado
    const compartirDocumento = async () => {

        try {

            // Abrimos el menu nativo de Android
            await Sharing.shareAsync(documento.uri, {

                // Indicamos el tipo de archivo
                mimeType: 'image/jpeg',

                // Mostramos el nombre del documento
                dialogTitle: `Compartir ${documento.nombre}`

            });

        } catch (error) {

            // Mostramos el error en consola
            console.log('Error al compartir:', error);
            
            // Tambien lo mostramos como una alerta
            Alert.alert(
                'Error al compartir.'
            );

        }

    };

// ==================================================
// INTERFAZ
// ==================================================

    return (

        <ScrollView
            style={styles.container}
            contentContainerStyle={styles.contenido}
        >
            
            {/*--Titulo--*/}
            <Text style={styles.titulo}>
                {documento.nombre}
            </Text>


            {/* Mostramos la imagen del documento */}

            <Image
                source={{ uri: documento.uri }}
                style={[
                    styles.imagen,
                    ampliado && styles.imagenAmpliada
                ]}
                resizeMode="contain"
            />


            {/*--Boton para ampliar o reducir--*/}

            <Pressable
                style={styles.boton}
                onPress={cambiarZoom}
            >

                <Text style={styles.textoBoton}>

                    {ampliado
                        ? 'Reducir Imagen'
                        : 'Ampliar Imagen'}

                </Text>

            </Pressable>

            {/*--Boton para compartir el documento--*/}
            <Pressable
                style={styles.botonCompartir}
                onPress={compartirDocumento}
            >

                <Text style={styles.textoBoton}>
                    Compartir Documento
                </Text>

            </Pressable>

        </ScrollView>

    );

}


// ==================================================
// ESTILOS
// ==================================================

const styles = StyleSheet.create({

    container: {
        flex: 1,
        backgroundColor: '#F4F8FC'
    },

    contenido: {
        alignItems: 'center',
        padding: 20
    },

    titulo: {
        fontSize: 28,
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: 25,
        color: '#003366'
    },

    imagen: {
        width: '100%',
        height: 400,
        marginBottom: 25
    },

    imagenAmpliada: {
        width: '100%',
        height: 700
    },

    boton: {
        width: '100%',
        backgroundColor: '#4A9BFF',
        padding: 18,
        borderRadius: 15
    },

    textoBoton: {
        color: 'white',
        fontSize: 22,
        fontWeight: 'bold',
        textAlign: 'center'
    },

    botonCompartir: {
        width: '100%',
        backgroundColor: '#57C785',
        padding: 18,
        borderRadius: 15,
        marginTop: 15
    }

});
