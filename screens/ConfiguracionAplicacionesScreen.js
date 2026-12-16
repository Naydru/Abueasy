// ==================================================
// IMPORTACIONES
// ==================================================

// Importamos React y Hooks
import React, { useState, useEffect } from 'react';

// Importamos componentes de React Native
import {
    View,             // Es un contenedor para otros componentes
    Text,             // Permite mostrar texto
    StyleSheet,       // Permite crear los estilos
    Pressable,
    FlatList,
    Modal,
    Alert
} from 'react-native';

// Importamos AsyncStorage
import AsyncStorage from '@react-native-async-storage/async-storage';

// Aplicaciones disponibles provisionalmente
const aplicacionesDisponibles = [
    {
        id: 'whatsapp',
        nombre: 'WhatsApp',
        url: 'https://wa.me/'
    },
    {
        id: 'youtube',
        nombre: 'YouTube',
        url: 'https://www.youtube.com/'
    },
    {
        id: 'maps',
        nombre: 'Google Maps',
        url: 'https://www.google.com/maps'
    },
    {
        id: 'gmail',
        nombre: 'Gmail',
        url: 'https://mail.google.com/'
    }
];

// ==================================================
// COMPONENTE PRINCIPAL
// ==================================================

export default function ConfiguracionAplicacionesScreen() {

    // !!!! NUEVO: Lista de aplicaciones favoritas
    const [favoritos, setFavoritos] = useState([]);

    // !!!! NUEVO: Controlamos la visibilidad del modal
    const [modalVisible, setModalVisible] = useState(false);


    // !!!! NUEVO: Recuperamos las favoritas al abrir
    useEffect(() => {
        cargarFavoritos();
    }, []);


    // ==================================================
    // FUNCIONES
    // ==================================================

    // !!!! NUEVO: Recuperamos las aplicaciones guardadas
    const cargarFavoritos = async () => {

        try {

            const datos = await AsyncStorage.getItem(
                'aplicacionesFavoritas'
            );

            const lista = datos ? JSON.parse(datos) : [];

            setFavoritos(
                Array.isArray(lista) ? lista : []
            );

        } catch (error) {

            console.log('Error al cargar favoritas:', error);

        }

    };


    // !!!! NUEVO: Guardamos las aplicaciones favoritas
    const guardarFavoritos = async (nuevaLista) => {

        try {

            await AsyncStorage.setItem(
                'aplicacionesFavoritas',
                JSON.stringify(nuevaLista)
            );

            setFavoritos(nuevaLista);

            return true;

        } catch (error) {

            Alert.alert(
                'Error',
                'No se pudieron guardar las aplicaciones.'
            );

            return false;

        }

    };


    // !!!! NUEVO: Agregamos una aplicación a favoritos
    const agregarAplicacion = async (aplicacion) => {

        // Verificamos que no esté registrada
        const existe = favoritos.some(
            favorito => favorito.id === aplicacion.id
        );

        if (existe) {

            Alert.alert(
                'Aplicación existente',
                'Esta aplicación ya está agregada.'
            );

            return;
        }

        // Agregamos la aplicación seleccionada
        const nuevaLista = [
            ...favoritos,
            aplicacion
        ];

        // Guardamos la lista actualizada
        const guardado = await guardarFavoritos(nuevaLista);

        // Cerramos el modal después de guardar
        if (guardado) {
            setModalVisible(false);
        }

    };


    // !!!! NUEVO: Eliminamos una aplicación favorita
    const eliminarAplicacion = (aplicacion) => {

        Alert.alert(
            'Eliminar aplicación',
            `¿Desea quitar ${aplicacion.nombre} de favoritos?`,
            [
                {
                    text: 'Cancelar',
                    style: 'cancel'
                },
                {
                    text: 'Eliminar',
                    style: 'destructive',

                    onPress: async () => {

                        // Quitamos la aplicación seleccionada
                        const nuevaLista = favoritos.filter(
                            favorito => favorito.id !== aplicacion.id
                        );

                        // Guardamos los cambios
                        await guardarFavoritos(nuevaLista);
                    }
                }
            ]
        );

    };

// ==================================================
// INTERFAZ
// ==================================================

    return (
        <View style={styles.container}>
            
            {/*--Titulo--*/}
            <Text style={styles.titulo}>
                Configurar Aplicaciones
            </Text>

            {/*--Boton para abrir el catalogo--*/}
            <Pressable
                style={styles.botonAgregar}
                onPress={() => setModalVisible(true)}
            >
                <Text style={styles.textoBoton}>
                    Agregar Aplicación
                </Text>
            </Pressable>


            {/*--Lista de aplicaciones favoritas--*/}
            <FlatList
                data={favoritos}
                keyExtractor={item => item.id}

                ListEmptyComponent={
                    <Text style={styles.mensaje}>
                        No hay aplicaciones favoritas configuradas.
                    </Text>
                }

                renderItem={({ item }) => (

                    <View style={styles.tarjeta}>

                        <Text style={styles.nombre}>
                            {item.nombre}
                        </Text>

                        <Pressable
                            style={styles.botonEliminar}
                            onPress={() => eliminarAplicacion(item)}
                        >
                            <Text style={styles.textoBoton}>
                                Eliminar
                            </Text>
                        </Pressable>

                    </View>

                )}
            />


            {/*--Modal para seleccionar aplicaciones--*/}
            <Modal
                visible={modalVisible}
                animationType="slide"
                onRequestClose={() => setModalVisible(false)}
            >

                <View style={styles.container}>

                    <Text style={styles.titulo}>
                        Seleccionar Aplicación
                    </Text>

                    {/*--Mostramos las aplicaciones disponibles--*/}
                    <FlatList
                        data={aplicacionesDisponibles}
                        keyExtractor={item => item.id}

                        renderItem={({ item }) => (

                            <Pressable
                                style={styles.tarjeta}
                                onPress={() => agregarAplicacion(item)}
                            >
                                <Text style={styles.nombre}>
                                    {item.nombre}
                                </Text>
                            </Pressable>

                        )}
                    />

                    {/*--Cerramos el modal sin guardar--*/}
                    <Pressable
                        style={styles.botonCancelar}
                        onPress={() => setModalVisible(false)}
                    >
                        <Text style={styles.textoBoton}>
                            Cancelar
                        </Text>
                    </Pressable>

                </View>

            </Modal>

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
        padding: 20
    },

    titulo: {
        fontSize: 28,
        fontWeight: 'bold',
        textAlign: 'center',
        color: '#003366',
        marginBottom: 25
    },

    // !!!! NUEVO: Boton Agregar
    botonAgregar: {
        backgroundColor: '#57C785',
        padding: 18,
        borderRadius: 15,
        marginBottom: 20
    },

    // !!!! NUEVO: Boton Eliminar
    botonEliminar: {
        backgroundColor: '#F45A5A',
        padding: 12,
        borderRadius: 12,
        marginTop: 12
    },

    // !!!! NUEVO: Boton Cancelar
    botonCancelar: {
        backgroundColor: '#4A9BFF',
        padding: 18,
        borderRadius: 15,
        marginTop: 15
    },

    textoBoton: {
        color: 'white',
        fontSize: 20,
        fontWeight: 'bold',
        textAlign: 'center'
    },

    // !!!! NUEVO: Tarjetas de aplicaciones
    tarjeta: {
        backgroundColor: 'white',
        padding: 20,
        borderRadius: 15,
        marginBottom: 15
    },

    nombre: {
        fontSize: 23,
        fontWeight: 'bold',
        color: '#003366'
    },

    // !!!! NUEVO: Mensajes informativos
    mensaje: {
        fontSize: 19,
        textAlign: 'center',
        marginTop: 30,
        color: '#555555'
    }

});