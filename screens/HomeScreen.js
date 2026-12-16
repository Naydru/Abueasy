// ==================================================
// IMPORTACIONES
// ==================================================

// Importamos React y Hooks
import React, { useState } from 'react';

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

// Importamos la configuracion global de fuente
import { useFont } from '../context/FontContext';

// ==================================================
// COMPONENTE PRINCIPAL
// ==================================================

export default function HomeScreen({ navigation }) {

  // -- CONTADOR PARA DESBLOQUEAR CONFIGURACIÓN OCULTA --

  // Se declara el estado contadorToques y una funcion setContadorToques para actualizarlo Se inicializa en 0
  const [contadorToques, setContadorToques] = useState(0);

  // Recuperamos la escala de fuente seleccionada
  const { escalaFuente } = useFont();

  // Dsbloquear menu de configuracion

  const tocarLogo = () => {

    const nuevoContador = contadorToques + 1;

    setContadorToques(nuevoContador);

    

    if (nuevoContador >= 5) {

      // Despues implementaremos el PIN

      setContadorToques(0); // Reiniciamos el contador

      navigation.navigate('Pin');
    }
  };


  // Calculamos el tamaño del texto de los botones
  const tamanoTexto = 32 * escalaFuente;
  
  // ==================================================
  // INTERFAZ
  // ==================================================

  return (

    <ScrollView
      contentContainerStyle={styles.container}
    >

      {/*--Logo Pequeño--*/}
      {/*Este logo tambien funciona como boton*/}
      {/*Si el usuario toca el logo, se llama a la función tocarLogo*/}
      <Pressable onPress={tocarLogo}>

        <Image
          source={require('../assets/logo_pequeno.png')}
          style={styles.logo}
        />

      </Pressable>


      {/*--Logo Texto--*/}
      <Image
        source={require('../assets/logo_letras.png')}
        style={styles.logoTexto}
        resizeMode="contain"
      />


      {/*--Boton Llamar--*/}
      <Pressable
        style={[styles.boton, styles.verde]}
        onPress={() =>
          navigation.navigate('Contactos')
        }
      >

        <Text style={[styles.textoBoton, {fontSize:tamanoTexto}]}>
          LLAMAR
        </Text>

      </Pressable>


      {/*--Boton Mis Aplicaciones--*/}
      <Pressable
          style={[styles.boton, styles.azul]}
          onPress={() => navigation.navigate('Aplicaciones')}
      >
          <Text style={[styles.textoBoton, {fontSize:tamanoTexto}]}>
              MIS APLICACIONES
          </Text>
      </Pressable>


      {/*--Boton Mis Documentos--*/}
      <Pressable
        style={[styles.boton, styles.naranja]}
        onPress={() =>
          navigation.navigate('Documentos')
        }
      >

        <Text style={[styles.textoBoton, {fontSize:tamanoTexto}]}>
          MIS DOCUMENTOS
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
    flexGrow: 1,                            // Permite que el contenido se expanda y haga scroll si es necesario
    backgroundColor: '#ffffff',
    alignItems: 'center',                   // Centrar horizontalmente el contenido
    justifyContent: 'center',               // Centrar verticalmente el contenido
    padding: 20,                            // Espacio alrededor del contenido
  },

  // Imagen Logo pequeño (Solo imagen)
  logo: {
    width: 210,
    height: 170,
    marginBottom: 10,
  },

  // Imgen Logo texto ( Solo letras)
  logoTexto: {
    width: '100%',
    maxWidth: 320,
    height: 90,
    marginBottom: 30
  },

  boton: {
    width: '100%',
    minHeight: 120,
    borderRadius: 25,
    marginBottom: 20,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 15,
    paddingVertical: 20
  },

  textoBoton: {
    color: 'white',
    fontSize: 32,
    fontWeight: 'bold',
    textAlign: 'center',
    flexShrink: 1,
  },

  // Boton llmar
  verde: {
    backgroundColor: '#57C785',
  },

  // Boton Aplicaciones
  azul: {
    backgroundColor: '#4A9BFF',
  },

  // Boton documentos
  naranja: {
    backgroundColor: '#F1B248',
  },

  // Boton emergencia
  rojo: {
    backgroundColor: '#F45A5A',
  },

});