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
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Colors } from '../../constants/Colors';

interface Producto {
  id: number;
  nombre: string;
  descripcion: string;
  precio: number;
  imagen: any;
}

export default function VistaProductos() {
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

  return (
    <SafeAreaProvider>
      <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
        <ScrollView contentContainerStyle={{ paddingBottom: 40 }}>
          {/* Barra superior */}
          <View style={styles.topBar}>
            <TextInput
              style={[styles.searchInput, { color: colors.text, backgroundColor: colors.card }]}
              placeholder="Buscar productos..."
              placeholderTextColor={colorScheme === 'dark' ? '#aaa' : '#555'}
              editable={false}
            />
            <Pressable style={styles.cartButton} onPress={() => router.push('/carrito')}>
              <Ionicons name="cart-outline" size={28} color={colors.text} />
            </Pressable>
          </View>

          <Text style={[styles.header, { color: colors.text }]}>Lista de productos</Text>

          {productos.map((producto) => (
            <ProductoItem
              key={producto.id}
              producto={producto}
              cantidad={cantidades[producto.id]}
              actualizarCantidad={actualizarCantidad}
              colors={colors}
            />
          ))}
        </ScrollView>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

// Componente para cada producto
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

        <Pressable
          style={[styles.botonAgregar]}
          onPress={() => alert(`Agregado ${cantidad} x ${producto.nombre} al carrito`)}>
          <Text style={styles.botonTexto}>Agregar al carrito</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 20,
    marginHorizontal: 20,
    padding: 10,
    borderRadius: 10
  },
  searchInput: { flex: 1, height: 40, borderRadius: 8, paddingHorizontal: 10, fontSize: 16, marginRight: 10 },
  cartButton: { padding: 6 },
  header: { fontSize: 32, fontWeight: 'bold', textAlign: 'center', marginVertical: 20 },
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
    textAlign: 'center',
    marginBottom: 10
  },
  botonAgregar: {
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: 'center',
    backgroundColor: '#572b4dff',

  },
  botonTexto: { color: '#fff', fontSize: 16, fontWeight: 'bold' }
});
