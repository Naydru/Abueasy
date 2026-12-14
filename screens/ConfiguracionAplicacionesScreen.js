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
} from 'react-native';

// Pantalla para administrar aplicaciones favoritas
export default function ConfiguracionAplicacionesScreen() {


// ==================================================
// INTERFAZ
// ==================================================

    return (
        <View style={styles.container}>
            
            {/*--Titulo--*/}
            <Text style={styles.titulo}>
                Configurar Aplicaciones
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
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20
    },

    titulo: {
        fontSize: 28,
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: 20
    },

    descripcion: {
        fontSize: 18,
        textAlign: 'center'
    }

});