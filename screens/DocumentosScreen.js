// ==================================================
// IMPORTACIONES
// ==================================================

import React, {
  useState,         // Permite manejar estados en el componente
  useEffect         // Permite ejecutar codigo al correr o actualizar el componente
} from 'react';

import {
    View,           // Es un contenedor para otros componentes
  Text,             // Permite mostrar texto
  StyleSheet,       // Permite crear los estilos
  Pressable,        // Permite crear botones dinamicos
  Image,            // Permite mostrar imagenes
  ScrollView,       // Permite hacer scroll en la pantalla
  Alert,            // Manda mnesajes de alerta al usuario
  TextInput         // Permite crear cajas de texto
} from 'react-native';

import * as ImagePicker from 'expo-image-picker'; // Permite poder seleccionar las imagenes desde galeria

import AsyncStorage from '@react-native-async-storage/async-storage'; // (IA) Permite guardar datos sin una base de datos


// ==================================================
// COMPONENTE PRINCIPAL
// ==================================================

export default function DocumentosScreen() {

  const [documentos, setDocumentos] = useState([]);               // Lista de documentos almacenados 

  const [imagenTemporal, setImagenTemporal] = useState(null);     // URI (ruta local) temporal de la imagen seleccionada

  const [nombreDocumento, setNombreDocumento] = useState('');     // Nombre que escribirá el usuario

  // --CARGAR DOCUMENTOS AL INICIAR--

  useEffect(() => {

    cargarDocumentos();

  }, []);

  // --RECUPERAR DOCUMENTOS GUARDADOS--

  const cargarDocumentos = async () => {

    try {

      const documentosGuardados =
        await AsyncStorage.getItem('documentos');

      if (documentosGuardados !== null) {

        setDocumentos(
          JSON.parse(documentosGuardados)
        );

      }

    } catch (error) {

      console.log(error);

    }

  };

  // --GUARDAR DOCUMENTOS--

  const guardarDocumentos = async (
    nuevosDocumentos
  ) => {

    try {

      await AsyncStorage.setItem(
        'documentos',
        JSON.stringify(nuevosDocumentos)
      );

    } catch (error) {

      console.log(error);

    }

  };


  // --SELECCIONAR IMAGEN--

  const seleccionarImagen = async () => {

    // Solicitar permisos
    const permiso =
      await ImagePicker.requestMediaLibraryPermissionsAsync();  // Solicita y espera el permiso para acceder a la galeria

    if (!permiso.granted) {

      // Alerta en caso de que no se acepten los permisos
      Alert.alert(
        'Permiso requerido',
        'Se necesita acceso a la galería.'
      );

      return;
    }

    // Abrir galería
    const resultado =
      await ImagePicker.launchImageLibraryAsync({   // Abre la galeria con parametros y espera la seleccion

        allowsEditing: true,

        quality: 1,

      });

    if (!resultado.canceled) {    // Si se selecciona una imagen se guarda la ruta temporal

      setImagenTemporal(
        resultado.assets[0].uri
      );

    }

  };


  //--GUARDAR NUEVO DOCUMENTO--

  const guardarDocumento = () => {

    // Validaciones

    if (!imagenTemporal) {

      Alert.alert(
        'Falta documento',
        'Seleccione una imagen.'
      );

      return;
    }

    if (nombreDocumento.trim() === '') {

      Alert.alert(
        'Falta nombre',
        'Escriba un nombre para el documento.'
      );

      return;
    }

    // Crear documento

    const nuevoDocumento = {

      id: Date.now(),

      nombre: nombreDocumento,

      uri: imagenTemporal

    };

    const nuevaLista = [

      ...documentos,

      nuevoDocumento

    ];

    setDocumentos(nuevaLista);

    guardarDocumentos(nuevaLista);

    // Limpiar formulario

    setImagenTemporal(null);

    setNombreDocumento('');
  };


  //-- ELIMINAR DOCUMENTO --

  const eliminarDocumento = (id) => {

    const nuevaLista =
      documentos.filter(
        documento =>
          documento.id !== id
      );

    setDocumentos(nuevaLista);

    guardarDocumentos(nuevaLista);

  };


  // ==================================================
  // INTERFAZ
  // ==================================================

  return (

    <ScrollView
      contentContainerStyle={styles.container}
    >

      <Text style={styles.titulo}>
        Mis Documentos
      </Text>


      {/*--Seleccionar imagen--*/}

      <Pressable
        style={styles.botonSeleccionar}
        onPress={seleccionarImagen}
      >

        <Text style={styles.textoBoton}>
          Seleccionar Documento
        </Text>

      </Pressable>

      {/*--Vista previa--*/}

      {
        imagenTemporal && (

          <Image
            source={{ uri: imagenTemporal }}
            style={styles.imagenPreview}
          />

        )
      }


      {/*--Nombre documento--*/}

      <TextInput
        style={styles.input}
        placeholder="Nombre del documento"
        value={nombreDocumento}
        onChangeText={setNombreDocumento}
      />

      {/*--Guardar--*/}

      <Pressable
        style={styles.botonGuardar}
        onPress={guardarDocumento}
      >

        <Text style={styles.textoBoton}>
          Guardar Documento
        </Text>

      </Pressable>

      
      {
      // ==================================================
      // LISTA DE DOCUMENTOS
      // ==================================================

      // Recorre la colección de documentos almacenados
      // y genera una tarjeta con imagen para cada uno.
      }

      {
        documentos.map(documento => (

          <View
            key={documento.id}
            style={styles.tarjeta}
          >

            <Text
              style={styles.nombreDocumento}
            >
              {documento.nombre}
            </Text>

            <Image
              source={{
                uri: documento.uri
              }}
              style={styles.imagenGuardada}
            />

            <Pressable
              style={styles.botonEliminar}
              onPress={() =>
                eliminarDocumento(
                  documento.id
                )
              }
            >

              <Text style={styles.textoBoton}>
                Eliminar
              </Text>

            </Pressable>

          </View>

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
    padding: 20,
    alignItems: 'center',
    backgroundColor: '#F4F8FC',
  },

  titulo: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 20,
  },

  botonSeleccionar: {
    backgroundColor: '#4A9BFF',
    padding: 15,
    borderRadius: 15,
    width: '100%',
    marginBottom: 15,
  },

  botonGuardar: {
    backgroundColor: '#57C785',
    padding: 15,
    borderRadius: 15,
    width: '100%',
    marginBottom: 20,
  },

  botonEliminar: {
    backgroundColor: '#F45A5A',
    padding: 10,
    borderRadius: 10,
    width: '100%',
    marginTop: 10,
  },

  textoBoton: {
    color: 'white',
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 18,
  },

  input: {
    width: '100%',
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 15,
    marginBottom: 15,
  },

  imagenPreview: {
    width: 250,
    height: 250,
    borderRadius: 15,
    marginBottom: 15,
  },

  tarjeta: {
    width: '100%',
    backgroundColor: 'white',
    borderRadius: 15,
    padding: 15,
    marginBottom: 20,
  },

  nombreDocumento: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 10,
  },

  imagenGuardada: {
    width: '100%',
    height: 250,
    borderRadius: 15,
  },

});