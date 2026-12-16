// ==================================================
// IMPORTACIONES
// ==================================================

// Importamos React y Hooks
import React, {
    useState,
    useEffect
} from 'react';

// Importamos componentes de React Native
import {
    View,               // Es un contenedor para otros componentes
    Text,               // Permite mostrar texto
    StyleSheet,         // Permite crear los estilos
    Pressable,          // Permite crear botones dinamicos
    ScrollView,         // Permite crear listas de elementos
    Alert,               // Manda mnesajes de alerta al usuario
    Linking             // Permite abrir enlaces externos ejemplo las llamadas
} from 'react-native';

// Importamos AsyncStorage
import AsyncStorage
from '@react-native-async-storage/async-storage';

// Importamos useFocusEffect para actualizar la lista cada vez que entremos a la pantalla
import {useFocusEffect} from '@react-navigation/native';

// Importamos la configuracion global de fuente
import { useFont } from '../context/FontContext';

// ==================================================
// COMPONENTE PRINCIPAL
// ==================================================

export default function ContactosScreen() {

    // Recuperamos la escala de fuente seleccionada
    const { escalaFuente } = useFont();
    
    // Lista de contactos favoritos
    const [contactos, setContactos] =
        useState([]);


    // Cargar contactos al entrar a la pantalla
    useFocusEffect(

        React.useCallback(() => {
            cargarContactos();
        }, [])

    );


    // Recuperar favoritos guardados 
    const cargarContactos = async () => {

        try {

            const datos =
                await AsyncStorage.getItem(
                    'contactos'
                );

            if (datos !== null) {
                setContactos(
                    JSON.parse(datos)
                );

            } else {
                setContactos([]);
            }

        }

        catch (error) {
            console.log(error);
        }

    };


    // Mostrar confirmación antes de llamar
    const llamarContacto = (nombre,telefono) => {

        Alert.alert(
            'Confirmar llamada',
            `¿Desea llamar a ${nombre}?`,

            [{text: 'Cancelar',style: 'cancel'},
             {text: 'Llamar', onPress: () => {Linking.openURL(`tel:${telefono}`);}}
            ]
        );
    };

// ==================================================
// INTERFAZ
// ==================================================
    return (

        <ScrollView
            contentContainerStyle={styles.container}
        >

            {/*--Titulo--*/}
            <Text style={[styles.titulo, {fontSize:32 * escalaFuente}]}>
                Contactos
            </Text>


            {/*--Mensaje si no existen favoritos--*/}

            {contactos.length === 0 && (
                    <Text style={[styles.mensaje, {fontSize:18 * escalaFuente}]}>
                        Aun no hay contactos favoritos.
                    </Text>
                )
            }


            {/*Recorrer todos los contactos favoritos*/}

            {
                contactos.map(contacto => (

                    <Pressable
                        key={contacto.id}
                        style={styles.tarjeta}

                        onPress={() => llamarContacto(contacto.nombre,contacto.telefono)}
                    >
                        {/*--Nombre de contacto en la tarjeta--*/}
                        <Text style={[styles.nombre, {fontSize:24 * escalaFuente}]}>
                            {contacto.nombre}
                        </Text>
                        
                        {/*--Numero telefonico de contacto en la tarjeta--*/}
                        <Text style={[styles.telefono, {fontSize:18 * escalaFuente}]}>
                            {contacto.telefono}
                        </Text>

                    </Pressable>
                ))
            }
        </ScrollView>
    );
}


// ==================================================
// ESTILOS
// ==================================================

const styles = StyleSheet.create({

    container: {
        flexGrow: 1,
        backgroundColor: '#F4F8FC',
        padding: 20,
        alignItems: 'center'
    },

    // Estilo para el titulo de la pantalla
    titulo: {
        fontSize: 32,
        fontWeight: 'bold',
        marginBottom: 25
    },

    // Estilo para mensajes simples
    mensaje: {
        fontSize: 18,
        textAlign: 'center',
        marginTop: 30
    },

    // Estilo para cada contacto en la lista
    tarjeta: {
        width: '100%',
        backgroundColor: '#57C785',
        borderRadius: 20,
        padding: 24,
        marginBottom: 15
    },

    // Estilo para el nombre del contacto
    nombre: {
        fontSize: 24,
        color: 'white',
        fontWeight: 'bold'
    },

    // Estilo para el numero telefonico del contacto
    telefono: {
        fontSize: 18,
        color: 'white',
        marginTop: 5
    }

});