// ==================================================
// IMPORTACIONES
// ==================================================

// Importamos React
import React from 'react';

// Importamos componentes de React Native
import {
    View,               // Es un contenedor para otros componentes
    Text,               // Permite mostrar texto
    StyleSheet          // Permite crear los estilos
} from 'react-native';

// ==================================================
// COMPONENTE PRINCIPAL
// ==================================================

export default function AplicacionesScreen() {


// ==================================================
// INTERFAZ
// ==================================================

    return (

        <View style={styles.container}>
            
            {/*--Titulo--*/}
            <Text style={styles.titulo}>
                Mis Aplicaciones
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
        justifyContent: 'center',
        alignItems: 'center'
    },

    titulo: {
        fontSize: 30,
        fontWeight: 'bold'
    }

});