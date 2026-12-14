// Importamos React y sus Hooks
import React, { useState, useCallback } from 'react';

// Importamos componentes de React Native
import {
    View,
    Text,
    StyleSheet,
    Pressable,
    FlatList,
    Image
} from 'react-native';

// Importamos AsyncStorage para recuperar documentos
import AsyncStorage from '@react-native-async-storage/async-storage';

// Importamos useFocusEffect para actualizar la lista al entrar
import { useFocusEffect } from '@react-navigation/native';


// Pantalla de consulta de documentos
export default function DocumentosScreen({ navigation }) {

    // Lista de documentos guardados
    const [documentos, setDocumentos] = useState([]);

    // Indica si estamos recuperando los documentos
    const [cargando, setCargando] = useState(true);


    // Recuperamos los documentos cada vez que abrimos la pantalla
    useFocusEffect(
        useCallback(() => {

            let activo = true;

            const cargarDocumentos = async () => {

                try {

                    // Recuperamos la lista desde AsyncStorage
                    const datos = await AsyncStorage.getItem('documentos');

                    // Convertimos los datos guardados en un arreglo
                    const lista = datos ? JSON.parse(datos) : [];

                    // Actualizamos la pantalla si sigue activa
                    if (activo) {
                        setDocumentos(Array.isArray(lista) ? lista : []);
                    }

                } catch (error) {

                    console.log('Error al cargar documentos:', error);

                    if (activo) {
                        setDocumentos([]);
                    }

                } finally {

                    if (activo) {
                        setCargando(false);
                    }

                }

            };

            setCargando(true);
            cargarDocumentos();

            // Evitamos actualizar estados al salir de la pantalla
            return () => {
                activo = false;
            };

        }, [])
    );


    // Abrimos el documento seleccionado
    const abrirDocumento = (documento) => {

        // Enviamos los datos a la pantalla de detalle
        navigation.navigate('DocumentoDetalle', {
            documento: documento
        });

    };


    // Interfaz principal
    return (

        <View style={styles.container}>

            <Text style={styles.titulo}>
                Mis Documentos
            </Text>

            <Text style={styles.descripcion}>
                Seleccione el documento que desea consultar.
            </Text>

            {/* Mensaje mientras se cargan los documentos */}
            {cargando && (
                <Text style={styles.mensaje}>
                    Cargando documentos...
                </Text>
            )}

            {/* Lista de documentos guardados */}
            {!cargando && (

                <FlatList

                    data={documentos}

                    keyExtractor={(item) => String(item.id)}

                    contentContainerStyle={styles.lista}

                    ListEmptyComponent={

                        <Text style={styles.mensaje}>
                            No hay documentos guardados.
                            Solicite a un familiar que agregue uno
                            desde Configuración.
                        </Text>

                    }

                    renderItem={({ item }) => (

                        <Pressable
                            style={styles.tarjeta}
                            onPress={() => abrirDocumento(item)}
                            accessibilityRole="button"
                            accessibilityLabel={`Abrir documento ${item.nombre}`}
                        >

                            {/* Miniatura del documento */}
                            <Image
                                source={{ uri: item.uri }}
                                style={styles.imagen}
                                resizeMode="cover"
                            />

                            {/* Nombre asignado por el familiar */}
                            <Text style={styles.nombre}>
                                {item.nombre}
                            </Text>

                            <Text style={styles.indicacion}>
                                Tocar para abrir
                            </Text>

                        </Pressable>

                    )}

                />

            )}

        </View>

    );

}


// Estilos de la pantalla
const styles = StyleSheet.create({

    container: {
        flex: 1,
        backgroundColor: '#F4F8FC',
        padding: 20
    },

    titulo: {
        fontSize: 32,
        fontWeight: 'bold',
        textAlign: 'center',
        color: '#003366',
        marginBottom: 10
    },

    descripcion: {
        fontSize: 18,
        textAlign: 'center',
        marginBottom: 25,
        color: '#333333'
    },

    lista: {
        paddingBottom: 30,
        flexGrow: 1
    },

    tarjeta: {
        backgroundColor: '#FFFFFF',
        borderRadius: 20,
        padding: 15,
        marginBottom: 18,
        alignItems: 'center',
        borderWidth: 2,
        borderColor: '#D7E7F5'
    },

    imagen: {
        width: '100%',
        height: 160,
        borderRadius: 12,
        marginBottom: 12
    },

    nombre: {
        fontSize: 24,
        fontWeight: 'bold',
        textAlign: 'center',
        color: '#003366'
    },

    indicacion: {
        fontSize: 16,
        color: '#555555',
        marginTop: 8
    },

    mensaje: {
        fontSize: 20,
        textAlign: 'center',
        color: '#555555',
        marginTop: 35,
        lineHeight: 30
    }

});