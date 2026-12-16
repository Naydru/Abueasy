
// Arquitectura general actual
// ==================================================
// Inicio
// ├── Configuracion (Boton Secreto en Logo)
// |   └── Pantalla de Bloqueo Pin
// |       ├── Configuracion Contactos
// |       ├── Configuracion Aplicaciones (pendiente, solo pantalla)
// |       ├── Configuracion Documentos
// |       └── Configuracion Fuente (pendiente, solo pantalla)
// ├── Contactos
// ├── Aplicaciones
// └── Documentos
//     └── Detalle Documento

// ==================================================


// ==================================================
// IMPORTACIONES
// ==================================================

// Importamos React
import React from 'react';

// Contenedor principal de navegación
import { NavigationContainer }
from '@react-navigation/native';

// Navegacion tipo Stack
import { createNativeStackNavigator }
from '@react-navigation/native-stack';

// Pantallas de la aplicación importadasa
import HomeScreen from './screens/HomeScreen';
import ConfiguracionScreen from './screens/ConfiguracionScreen';
import PinScreen from './screens/PinScreen';
import ConfiguracionContactosScreen from './screens/ConfiguracionContactosScreen';
import ConfiguracionAplicacionesScreen from './screens/ConfiguracionAplicacionesScreen';
import ConfiguracionDocumentosScreen from './screens/ConfiguracionDocumentosScreen';
import ConfiguracionFuenteScreen from './screens/ConfiguracionFuenteScreen';

import ContactosScreen from './screens/ContactosScreen';
import AplicacionesScreen from './screens/AplicacionesScreen';
import DocumentosScreen from './screens/DocumentosScreen';
import DocumentoDetalleScreen from './screens/DocumentoDetalleScreen';

// Importamos el proveedor de tamaño de fuente
import { FontProvider } from './context/FontContext';

// ==================================================
// CONFIGURACION DEL NAVEGADOR
// ==================================================

const Stack = createNativeStackNavigator();

// ==================================================
// COMPONENTE PRINCIPAL
// ==================================================

export default function App() {

  return (

    <FontProvider>
    <NavigationContainer>

      <Stack.Navigator>

        {/*--Pantalla principal--*/}
        {/*Aqui estan los botones documentos, llamadas y apps, ademas de un boton secreto de configuracion*/}
        <Stack.Screen
          name="Inicio"
          component={HomeScreen} // Salta a la pantalla principal 
        />

        {/*--Configuración administrativa--*/}
        {/*Dentro de este menu oculto se podran ajustar opciones como contctos favoritos, atajos a aplicaciones, documentos importantes, contrastem, tamaño letra*/}
        <Stack.Screen
          name="Configuracion"
          component={ConfiguracionScreen} 
        />

        {/*--Pantalla de Bloqueo PIN--*/}
        {/*Despues de acceder al boton oculto se muestra esta pantalla con un bloqueo de pin, si el pin es correcto se accedera a la configuracion de la app*/}
        <Stack.Screen
          name="Pin"
          component={PinScreen} //salta la pantalla donde se pide el Pin
        />

        {/*--Pantalla Configuracion Contactos--*/}
        {/*Aqui se configuraran los contactos favoritos anclandolos de los guardados en el telefono*/}
        <Stack.Screen
          name="ConfiguracionContactos"
          component={ConfiguracionContactosScreen} //salta la pantalla de configuración de contactos
        />
        
        {/*--Aplicaciones Favoritas--*/}
        {/*Aqui se podra acceder rapidamente a las aplicaciones anclandas previamente*/}
        <Stack.Screen
          name="ConfiguracionAplicaciones"
          component={ConfiguracionAplicacionesScreen} //salta la pantalla de configuración de aplicaciones
        />

        {/*--Pantalla Configuracion Documentos--*/}
        {/*Aqui se podran configurar documentos importantes para su futura visualización en la parte frontal de la app*/}
        <Stack.Screen
          name="ConfiguracionDocumentos"
          component={ConfiguracionDocumentosScreen} //salta la pantalla de configuración de documentos
        />

        {/*--Pantalla Configuracion Fuente--*/}
        {/*Aqui se podran cambiar el tamaño de fuente de la app*/}
        <Stack.Screen
          name="ConfiguracionFuente"
          component={ConfiguracionFuenteScreen} //salta la pantalla de configuración de fuente
        />

        {/*--Contactos favoritos--*/}
        {/*Aqui se podra llamar contactos previamente registrados en el telefono en un estilo como si se tratase de una agenda de favoritos*/}
        <Stack.Screen
          name="Contactos"
          component={ContactosScreen}
        />

        {/*--Aplicaciones Ancladas--*/}
        {/*Aqui se veran las aplicaciones ancladas previamente en la seccion de configuracion*/}
        <Stack.Screen
          name="Aplicaciones"
          component={AplicacionesScreen}
        />
        
        {/*--Documentos personales--*/}
        {/*Aqui se podran consultar la lista de documentos previamente configurados*/}
        <Stack.Screen
          name="Documentos"
          component={DocumentosScreen}
        />

        {/*--Documento Detalle--*/}
        {/*Aqui se podra ver a detalle algun documento previamente configurado ademas de hacer zoom y compartir*/}
        <Stack.Screen
          name="DocumentoDetalle"
          component={DocumentoDetalleScreen}
        />

      </Stack.Navigator>

    </NavigationContainer>
    </FontProvider>

  );

}