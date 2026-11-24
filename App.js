
// Arquitectura general actual
// ==================================================
// Inicio
// ├── Configuracion (Boton Secreto en Logo) presionando 5 vecees luego pondremos pin
// ├── Llamar
// ├── Documentos
// └── Configuracion
//     └── Configuracion Contactos
// ==================================================


// ==================================================
// IMPORTACIONES
// ==================================================

// Libreria principal de React
import React from 'react';

// Contenedor principal de navegación
import { NavigationContainer }
from '@react-navigation/native';

// Navegacion tipo Stack
import { createNativeStackNavigator }
from '@react-navigation/native-stack';

// Pantallas de la aplicación importadasa
import ConfiguracionScreen from './screens/ConfiguracionScreen';
import ConfiguracionContactosScreen from './screens/ConfiguracionContactosScreen';



import HomeScreen from './screens/HomeScreen';
import DocumentosScreen from './screens/DocumentosScreen';
import ContactosScreen from './screens/ContactosScreen';



// ==================================================
// CONFIGURACION DEL NAVEGADOR
// ==================================================

const Stack = createNativeStackNavigator();

// ==================================================
// COMPONENTE PRINCIPAL
// ==================================================

export default function App() {

  return (

    <NavigationContainer>

      <Stack.Navigator>

        {/*--Pantalla principal--*/}
        {/*Aqui planeo tener los botones principales para documentos, llamadas y apps, ademas de un boton secreto de configuracion*/}

        <Stack.Screen
          name="Inicio"
          component={HomeScreen} // Salta a la pantalla principal 
        />

        {/*--Aplicaciones Favoritas--*/}
        {/*Aqui se podran abrir las aplicaciones previamente ancladas en configuracion */}

        {/*--Documentos personales--*/}
        {/*Aqui se podra agregar documentos desde galeria o camara poniendole un nombre y se debe previsualizar y abrir en el futuro*/}

        <Stack.Screen
          name="Documentos"
          component={DocumentosScreen}
        />

        {/*--Contactos favoritos--*/}
        {/*Aqui se podra llamar contactos previamente registrados en el telefono en un estilo como si se tratase de una agenda de favoritos*/}

        <Stack.Screen
          name="Contactos"
          component={ContactosScreen}
        />

        {/*--Configuración administrativa--*/}
        {/*Dentro de este menu oculto se podran ajustar opciones como contctos favoritos, atajos a aplicaciones, contrastem, tamaño letra*/}

        <Stack.Screen
          name="Configuracion"
          component={ConfiguracionScreen} 
        />

        {/*--Pantalla Configuracion Contactos--*/}
        <Stack.Screen
          name="ConfiguracionContactos"
          component={ConfiguracionContactosScreen} //salta la pantalla de configuración de contactos
        />

      </Stack.Navigator>

    </NavigationContainer>

  );

}