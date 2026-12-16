// ==================================================
// IMPORTACIONES
// ==================================================

// Importamos React y sus Hooks
import React, {
    createContext,
    useContext,
    useEffect,
    useState
} from 'react';

// Importamos AsyncStorage
import AsyncStorage from '@react-native-async-storage/async-storage';


// Creamos el contexto para compartir el tamaño de fuente
const FontContext = createContext(null);

// Definimos los tamaños disponibles
const tamanos = {
    normal: 1,
    grande: 1.25,
    extraGrande: 1.5
};


// ==================================================
// COMPONENTE PRINCIPAL
// ==================================================

export function FontProvider({ children }) {

    // Guardamos el tamaño seleccionado
    const [tamanoFuente, setTamanoFuente] = useState('normal');

    // Indicamos cuando termina de cargarse la configuracion
    const [cargando, setCargando] = useState(true);


    // Recuperamos la preferencia al iniciar la aplicacion
    useEffect(() => {

        const cargarFuente = async () => {

            try {

                // Leemos la configuracion almacenada
                const guardado = await AsyncStorage.getItem(
                    'tamanoFuente'
                );

                // Comprobamos que sea una opcion válida
                if (guardado && tamanos[guardado]) {
                    setTamanoFuente(guardado);
                }

            } catch (error) {

            } finally {

                setCargando(false);

            }

        };

        cargarFuente();

    }, []);


    // Guardamos el tamaño seleccionado por el familiar
    const cambiarFuente = async (nuevoTamano) => {

        // Evitamos valores desconocidos
        if (!tamanos[nuevoTamano]) {
            return false;
        }

        try {

            // Guardamos la preferencia en el teléfono
            await AsyncStorage.setItem(
                'tamanoFuente',
                nuevoTamano
            );

            // Actualizamos el contexto
            setTamanoFuente(nuevoTamano);

            return true;

        } catch (error) {

            console.log('Error al guardar fuente:', error);
            return false;

        }

    };


    return (

        <FontContext.Provider
            value={{
                tamanoFuente,
                cambiarFuente,
                escalaFuente: tamanos[tamanoFuente],
                cargando
            }}
        >
            {children}
        </FontContext.Provider>

    );

}


// Hook para consultar la configuración desde cualquier pantalla
export function useFont() {

    const contexto = useContext(FontContext);

    return contexto;

}