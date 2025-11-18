import { useState } from 'react';
import {
    View, Text, Image, TextInput, Button, ScrollView, StyleSheet,
    TouchableOpacity
} from 'react-native';
export default function ProfilStatique() {

    const [name, setName] = useState("Ali");
    return (
        <ScrollView contentContainerStyle={styles.container} >
            < Image
                source ={require('../assets/images/1-catppuccin.png')}
                style={styles.avatar}
                
            />
            <Text style={styles.title} >Profil utilisateur </Text>
            <Text style={styles.label} > Nom:</Text>
            < TextInput
                style={styles.input}
                placeholder="Nom non modifiable "
                editable={true}
                value={name}
                onChangeText={text => setName(text)}
            />
            <Text style={styles.label} > Message:</Text>
            <Text style={styles.message} >Bonjour {name}👋</Text>
            <TouchableOpacity style={{backgroundColor:'#e0abffff'}} onPress={() => { alert("You pressed the button " + name) }}
            > 
            <Text style={{color: 'white', padding: 10}}>Action activée</Text>
            </TouchableOpacity>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        padding: 40,
        alignItems: 'center',
        height: '100%',

    },
    avatar: {
        width: 150,
        height: 150,
        borderRadius: 75,
        marginBottom: 20,
    },
    title: {
        fontSize: 22,
        fontWeight: 'bold',
        marginBottom: 20,
    },
    label: {
        alignSelf: 'flex-start',
        fontSize: 16,
        marginBottom: 5,
    },
    input: {
        width: '100%',
        borderWidth: 1,
        borderColor: '#ccc',
        padding: 10,
        marginBottom: 20,
        borderRadius: 5,
        backgroundColor: '#eee',
    },
    message: {
        fontSize: 18,
        color: 'gray',
        marginBottom: 20,
    },
});
