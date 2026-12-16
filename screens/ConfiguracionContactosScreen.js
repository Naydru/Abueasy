// ==================================================
// IMPORTACIONES
// ==================================================

// Importamos React y Hooks
import React, {useState,useEffect} from 'react';

// Importamos componentes de React Native
import {
    View,             // Es un contenedor para otros componentes
    Text,             // Permite mostrar texto
    StyleSheet,       // Permite crear los estilos
    Pressable,        // Permite crear botones dinamicos
    FlatList,         // Permite crear listas de elementos
    Modal,            // Permite crear modales
    Alert             // Manda mnesajes de alerta al usuario
    
} from 'react-native';

// Importamos contactos del dispositivo
import * as Contacts
from 'expo-contacts/legacy';

// Importamos almacenamiento local (IA)
import AsyncStorage
from '@react-native-async-storage/async-storage';


// ==================================================
// COMPONENTE PRINCIPAL
// ==================================================

export default function ConfiguracionContactosScreen() {

    // Lista de favoritos
    const [favoritos, setFavoritos] =
        useState([]);

    // Lista completa del teléfono
    const [contactosTelefono,
        setContactosTelefono] =
        useState([]);

    // Control del modal
    const [modalVisible,
        setModalVisible] =
        useState(false);


    // Cargar información al abrir pantalla
    useEffect(() => {

        cargarFavoritos();
        cargarContactosTelefono();

    }, []);


    // Recuperar favoritos guardados
    const cargarFavoritos = async () => {

        try {

            const datos =
                await AsyncStorage.getItem(
                    'contactos'
                );

            if (datos !== null) {
                setFavoritos(JSON.parse(datos)
                );
            }

        }

        catch (error) {
            console.log(error);
        }

    };


    // Guardar favoritos
    const guardarFavoritos = async (
        nuevaLista
    ) => {

        try {

            await AsyncStorage.setItem(
                'contactos',
                JSON.stringify(nuevaLista)
            );

        }

        catch (error) {

            console.log(error);

        }

    };


    // Obtener contactos reales del teléfono
    const cargarContactosTelefono =
        async () => {

            const { status } =
                await Contacts.requestPermissionsAsync();

            if (status !== 'granted') {

                Alert.alert(
                    'Permiso requerido',
                    'Se necesita acceso a contactos.'
                );

                return;
            }

            const { data } =
                await Contacts.getContactsAsync({

                    fields: [
                        Contacts.Fields.PhoneNumbers
                    ]

                });

            setContactosTelefono(data);

        };


    // Agregar favorito
    const agregarFavorito = async (
        contacto
    ) => {

        // Verificar que exista número
        if (
            !contacto.phoneNumbers ||
            contacto.phoneNumbers.length === 0
        ) {

            Alert.alert(
                'Sin número',
                'El contacto no tiene teléfono.'
            );

            return;
        }

        // Evitar duplicados
        const existe =
            favoritos.some(
                item =>
                    item.id === contacto.id
            );

        if (existe) {

            Alert.alert(
                'Contacto existente',
                'Ya fue agregado.'
            );

            return;
        }

        // Crear favorito
        const nuevoFavorito = {

            id: contacto.id,

            nombre: contacto.name,

            telefono:
                contacto.phoneNumbers[0].number

        };

        const nuevaLista = [

            ...favoritos,

            nuevoFavorito

        ];

        setFavoritos(
            nuevaLista
        );

        await guardarFavoritos(
            nuevaLista
        );

        setModalVisible(false);

    };


    // Eliminar favorito
    const eliminarFavorito = async (
        id
    ) => {

        const nuevaLista =
            favoritos.filter(
                favorito =>
                    favorito.id !== id
            );

        setFavoritos(
            nuevaLista
        );

        await guardarFavoritos(
            nuevaLista
        );

    };

// ==================================================
// INTERFAZ
// ==================================================

    return (

        <View style={styles.container}>
            
            {/*--Titulo--*/}
            <Text style={styles.titulo}>
                Contactos Favoritos
            </Text>


            {/*--Boton agregar--*/}

            <Pressable

                style={styles.botonAgregar}

                onPress={() =>
                    setModalVisible(true)
                }

            >

                <Text style={styles.textoBoton}>
                    Agregar Contacto
                </Text>

            </Pressable>


            {/*--Lista favoritos--*/}

            <FlatList

                data={favoritos}

                keyExtractor={item =>
                    item.id
                }

                renderItem={({ item }) => (

                    <View style={styles.tarjeta}>

                        <Text
                            style={styles.nombre}
                        >
                            {item.nombre}
                        </Text>

                        <Text>
                            {item.telefono}
                        </Text>

                        <Pressable

                            style={
                                styles.botonEliminar
                            }

                            onPress={() =>
                                eliminarFavorito(
                                    item.id
                                )
                            }

                        >

                            <Text
                                style={
                                    styles.textoBoton
                                }
                            >
                                Eliminar
                            </Text>

                        </Pressable>

                    </View>

                )}

            />


            {/*--Modal contactos telefono--*/}

            <Modal

                visible={modalVisible}

                animationType="slide"

            >

                <View style={styles.container}>

                    <Text
                        style={styles.titulo}
                    >
                        Seleccionar Contacto
                    </Text>

                    <FlatList

                        data={
                            contactosTelefono
                        }

                        keyExtractor={item =>
                            item.id
                        }

                        renderItem={
                            ({ item }) => (

                                <Pressable

                                    style={
                                        styles.tarjeta
                                    }

                                    onPress={() =>
                                        agregarFavorito(
                                            item
                                        )
                                    }
                                >

                                    <Text
                                        style={
                                            styles.nombre
                                        }
                                    >
                                        {item.name}
                                    </Text>

                                </Pressable>

                            )
                        }

                    />

                    <Pressable

                        style={
                            styles.botonCancelar
                        }

                        onPress={() =>
                            setModalVisible(
                                false
                            )
                        }

                    >

                        <Text
                            style={
                                styles.textoBoton
                            }
                        >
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
        marginBottom: 20
    },

    tarjeta: {
        backgroundColor: 'white',
        padding: 15,
        borderRadius: 15,
        marginBottom: 10
    },

    nombre: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 5
    },

    botonAgregar: {
        backgroundColor: '#57C785',
        padding: 15,
        borderRadius: 15,
        marginBottom: 20
    },

    botonEliminar: {
        backgroundColor: '#F45A5A',
        padding: 10,
        borderRadius: 10,
        marginTop: 10
    },

    botonCancelar: {
        backgroundColor: '#4A9BFF',
        padding: 15,
        borderRadius: 15,
        marginTop: 15
    },

    textoBoton: {
        color: 'white',
        textAlign: 'center',
        fontWeight: 'bold'
    }

});