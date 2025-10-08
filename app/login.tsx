import { View, Alert, Text, TextInput, TouchableOpacity, StyleSheet, useColorScheme, } from 'react-native';
import { useState } from 'react';
import { useRouter } from 'expo-router';
import { Colors } from '../constants/Colors';

export default function LoginScreen() {
    const colorScheme = useColorScheme();
    const colors = Colors[colorScheme ?? 'light'];
    console.log("Tema actual:", colorScheme);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const router = useRouter();

    const handleLogin = () => {
        if (email === null || email === "") return Alert.alert('El email es obligatorio');
        if (password === null || password === "") return Alert.alert('La contraseña es obligatoria');

        Alert.alert(
            "Bienvenido",
            `Has iniciado sesión con éxito\n\nEmail: ${email}\nContraseña: ${password}`,
            [
                { text: "Cancelar" },
                { text: "OK",  onPress: () => router.push('/vistaproductos') }
            ]
        )

    };

    return (
        <View style={[styles.container, { backgroundColor: colors.background }]}>
            <Text style={[styles.title, { color: colors.text }]}>Iniciar Sesión</Text>

            <TextInput
                style={[styles.input, { backgroundColor: colors.input, color: colors.text }]}
                placeholder="Email"
                value={email}
                onChangeText={setEmail}
            />

            <TextInput
                style={[styles.input, { backgroundColor: colors.input, color: colors.text }]}
                placeholder="Contraseña"
                value={password}
                onChangeText={setPassword}
                secureTextEntry
            />

            <TouchableOpacity style={styles.button} onPress={handleLogin}>
                <Text style={styles.buttonText}>Entrar</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.button} onPress={() => router.push('/registro')}>
                <Text style={styles.buttonText}>No tienes cuenta? Regístrate</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        padding: 20,
    },
    title: {
        fontSize: 32,
        fontWeight: 'bold',
        marginBottom: 40,
        textAlign: 'center',
    },
    input: {
        backgroundColor: '#fff',
        padding: 15,
        marginBottom: 15,
        borderRadius: 8,
        fontSize: 16,
    },
    button: {
        backgroundColor: '#572b4dff',
        padding: 15,
        borderRadius: 8,
        alignItems: 'center',
        marginTop: 10,
        justifyContent: 'center',
    },
    buttonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: 'bold',
    },
});