// ==================================================
// IMPORTACIONES
// ==================================================

// Importamos React y Hooks
import React, { useState, useCallback } from 'react';

// Importamos componentes de React Native
import {
    View,               // Es un contenedor para otros componentes
    Text,               // Permite mostrar texto
    StyleSheet,         // Permite crear los estilos
    Pressable,
    Alert,
    Linking,
    FlatList
} from 'react-native';

// Importamos la configuracion global de fuente
import { useFont } from '../context/FontContext';

// Importamos AsyncStorage
import AsyncStorage from '@react-native-async-storage/async-storage';

// Importamos useFocusEffect para actualizar la lista cada vez que entremos a la pantalla
import { useFocusEffect } from '@react-navigation/native';

// ==================================================
// COMPONENTE PRINCIPAL
// ==================================================

export default function AplicacionesScreen() {

// Recuperamos la escala de fuente seleccionada
const { escalaFuente } = useFont();

// Lista de aplicaciones favoritas
    const [aplicaciones, setAplicaciones] = useState([]);

    // Controlamos la carga inicial
    const [cargando, setCargando] = useState(true);


    // CARGAR APLICACIONES

    // Recuperamos las aplicaciones guardadas
    const cargarAplicaciones = async () => {

        try {

            // Recuperamos la lista desde AsyncStorage
            const datos = await AsyncStorage.getItem(
                'aplicacionesFavoritas'
            );

            // Convertimos los datos guardados en un arreglo
            const lista = datos ? JSON.parse(datos) : [];

            // Actualizamos las aplicaciones favoritas
            setAplicaciones(
                Array.isArray(lista) ? lista : []
            );

        } catch (error) {
            Alert.alert(
                'Error',
                'No se pudieron recuperar las aplicaciones.'
            );

        } finally {
            setCargando(false);
        }

    };


    // Actualizamos las aplicaciones al entrar
    useFocusEffect(
        useCallback(() => {

            setCargando(true);
            cargarAplicaciones();

        }, [])
    );


    // ==================================================
    // ABRIR APLICACION
    // ==================================================

    // Abrimos el enlace de la aplicación
    const abrirAplicacion = async (aplicacion) => {

        try {

            // Verificamos que exista una dirección válida
            if (!aplicacion.url) {

                Alert.alert(
                    'No disponible',
                    'Esta aplicación no tiene un enlace configurado.'
                );

                return;
            }

            // Solicitamos a Android abrir el enlace
            await Linking.openURL(aplicacion.url);

        } catch (error) {
            Alert.alert(
                'Error',
                `No se pudo abrir ${aplicacion.nombre}.`
            );

        }

    };

// ==================================================
// INTERFAZ
// ==================================================

    return (

        <View style={styles.container}>
            
            {/*--Titulo--*/}
            <Text style={[styles.titulo, {fontSize:32 * escalaFuente}]}>
                Mis Aplicaciones
            </Text>

            {!cargando && (

                <FlatList

                    data={aplicaciones}

                    keyExtractor={(item) => item.id}

                    contentContainerStyle={styles.lista}

                    ListEmptyComponent={

                        <Text
                            style={[styles.mensaje, {fontSize:18 * escalaFuente}]}
                        >
                            No hay aplicaciones favoritas configuradas.
                        </Text>

                    }

                    renderItem={({ item }) => (

                        <Pressable

                            style={styles.boton}

                            onPress={() => abrirAplicacion(item)}

                            accessibilityRole="button"

                            accessibilityLabel={`Abrir ${item.nombre}`}

                        >

                            <Text
                                style={[styles.textoBoton, {fontSize: 24 * escalaFuente}]}
                            >
                                {item.nombre}
                            </Text>

                        </Pressable>

                    )}

                />

            )}

        </View>

    );

}


// ==================================================
// ESTILOS
// ==================================================

const styles = StyleSheet.create({

    container: {
        flex: 1,
        backgroundColor: '#FFFFFF',
        padding: 20
    },

    titulo: {
        fontSize: 32,
        fontWeight: 'bold',
        color: '#003366',
        textAlign: 'center',
        marginBottom: 25
    },

    // Estilo de la lista
    lista: {
        flexGrow: 1,
        paddingBottom: 30
    },

    // Botones de aplicaciones
    boton: {
        width: '100%',
        minHeight: 100,
        backgroundColor: '#4A9BFF',
        borderRadius: 20,
        padding: 20,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 18
    },

    // Texto botones
    textoBoton: {
        color: 'white',
        fontSize: 24,
        fontWeight: 'bold',
        textAlign: 'center',
        flexShrink: 1
    },

    // Mensajes informativos
    mensaje: {
        fontSize: 18,
        color: '#555555',
        textAlign: 'center',
        marginTop: 30,
        lineHeight: 28
    }

});