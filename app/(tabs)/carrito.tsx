import { useState } from 'react';
import {
    Image,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    View,
    useColorScheme
} from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '../../constants/Colors';

interface Producto {
    id: number;
    nombre: string;
    descripcion: string;
    precio: number;
    imagen: any;
}

export default function Carrito() {
    const colorScheme = useColorScheme();
    const colors = colorScheme === 'dark' ? Colors.dark : Colors.light;

    const [productos] = useState<Producto[]>([
        {
            id: 1,
            nombre: 'Anillo Oro',
            descripcion: 'Descripción del producto 1',
            precio: 29.99,
            imagen: require('../../assets/producto1.jpeg')
        },
        {
            id: 2,
            nombre: 'Cadena dorada',
            descripcion: 'Descripción del producto 2',
            precio: 49.99,
            imagen: require('../../assets/producto2.jpeg')
        },
        {
            id: 3,
            nombre: 'Pulseras acero',
            descripcion: 'Descripción del producto 3',
            precio: 19.99,
            imagen: require('../../assets/producto3.jpeg')
        }
    ]);

    const [cantidades, setCantidades] = useState<{ [key: number]: number }>({
        1: 1,
        2: 1,
        3: 1
    });

    const actualizarCantidad = (id: number, value: number) => {
        setCantidades({ ...cantidades, [id]: value });
    };

    const subtotal = productos.reduce(
        (sum, p) => sum + p.precio * (cantidades[p.id] || 1),
        0
    );
    const impuestos = subtotal * 0.16;
    const total = subtotal + impuestos;

    return (
        <SafeAreaProvider>
            <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
                <ScrollView contentContainerStyle={{ paddingBottom: 40 }}>
                    <Text style={[styles.header, { color: colors.text }]}>Carrito de compras</Text>

                    {productos.map((producto) => (
                        <ProductoItem
                            key={producto.id}
                            producto={producto}
                            cantidad={cantidades[producto.id]}
                            actualizarCantidad={actualizarCantidad}
                            colors={colors}
                        />
                    ))}

                    <ResumenTotales subtotal={subtotal} impuestos={impuestos} total={total} colors={colors} />

                    <Pressable style={[styles.botonComprar]} onPress={() => alert('Compra realizada')}>
                        <Text style={styles.botonTexto}>Comprar</Text>
                    </Pressable>
                </ScrollView>
            </SafeAreaView>
        </SafeAreaProvider>
    );
}

function ProductoItem({
    producto,
    cantidad,
    actualizarCantidad,
    colors
}: {
    producto: Producto;
    cantidad: number;
    actualizarCantidad: (id: number, value: number) => void;
    colors: typeof Colors.light;
}) {
    return (
        <View style={[styles.productoCard, { backgroundColor: colors.card }]}>
            <Image source={producto.imagen} style={styles.productoImagen} />
            <View style={styles.productoInfo}>
                <Text style={[styles.productoNombre, { color: colors.text }]}>{producto.nombre}</Text>
                <Text style={[styles.productoDescripcion, { color: colors.text }]}>{producto.descripcion}</Text>
                <Text style={[styles.productoPrecio, { color: colors.text }]}>${producto.precio.toFixed(2)}</Text>
                <TextInput
                    style={[styles.inputCantidad, { color: colors.text, borderColor: colors.text }]}
                    keyboardType="numeric"
                    value={cantidad.toString()}
                    onChangeText={(text) => {
                        const num = parseInt(text) || 1;
                        actualizarCantidad(producto.id, num);
                    }}
                />
            </View>
        </View>
    );
}

function ResumenTotales({
    subtotal,
    impuestos,
    total,
    colors
}: {
    subtotal: number;
    impuestos: number;
    total: number;
    colors: typeof Colors.light;
}) {
    return (
        <View style={styles.resumenContainer}>
            <Text style={[styles.resumenTexto, { color: colors.text }]}>Subtotal: ${subtotal.toFixed(2)}</Text>
            <Text style={[styles.resumenTexto, { color: colors.text }]}>Impuestos: ${impuestos.toFixed(2)}</Text>
            <Text style={[styles.resumenTexto, { color: colors.text, fontWeight: 'bold' }]}>Total: ${total.toFixed(2)}</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1 },
    header: {
        fontSize: 32,
        fontWeight: 'bold',
        textAlign: 'center',
        marginVertical: 20
    },
    productoCard: {
        flexDirection: 'row',
        borderRadius: 10,
        padding: 15,
        marginHorizontal: 20,
        marginVertical: 10,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        elevation: 5
    },
    productoImagen: { width: 100, height: 100, borderRadius: 8 },
    productoInfo: { flex: 1, paddingLeft: 15 },
    productoNombre: { fontSize: 18, fontWeight: 'bold' },
    productoDescripcion: { fontSize: 14, opacity: 0.8, marginVertical: 4 },
    productoPrecio: { fontSize: 16, fontWeight: '600', marginBottom: 8 },
    inputCantidad: {
        borderWidth: 1,
        borderRadius: 5,
        padding: 8,
        width: 60,
        textAlign: 'center'
    },
    resumenContainer: {
        marginTop: 30,
        marginHorizontal: 20,
        paddingVertical: 15,
        borderTopWidth: 1,
        borderColor: '#ccc'
    },
    resumenTexto: {
        fontSize: 18,
        marginVertical: 2
    },
    botonComprar: {
        marginHorizontal: 20,
        marginTop: 20,
        paddingVertical: 12,
        borderRadius: 8,
        alignItems: 'center',
        backgroundColor: '#572b4dff',

    },
    botonTexto: { color: '#fff', fontSize: 18, fontWeight: 'bold' }
});
