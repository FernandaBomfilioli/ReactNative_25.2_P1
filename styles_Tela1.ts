import { Platform, StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    container: {
        flex:1, 
        backgroundColor: '#cae1ffff',
        paddingTop: 60,
        paddingHorizontal: 30,
    },
    header:{
        flexDirection: "row",
        alignItems: 'center',
        marginBottom: 5
    },
    perfil: {
        backgroundColor: '#fff',
        borderRadius: 50,
        width: 50,
        height: 50,
    },
    textPerfil:{
        color: '#000000ff',
        fontWeight: 'bold',
        marginLeft: 10
    },
    input: {
        backgroundColor:'#fff',
        color: '#000',
        fontSize: 15,
        padding: Platform.OS === 'ios' ? 15 : 10,
        marginTop: 30,
        borderRadius: 30,
    },
    notes:{
        fontSize: 12,
        fontWeight: 'bold',
        flexDirection: "row",
        justifyContent: 'space-between',
        marginTop: 20
    },
    cards:{
        backgroundColor: '#6c82e4ff',
        borderRadius: 40,
        marginTop:20,
        padding:20,
        height: 250,
        flexDirection: "row",  
        justifyContent: "space-between",
    },
    cardLeft:{
    flex: 1
},
    imageMedico:{
        marginLeft:-140,
        width: 100,
        height: 200,
        marginTop:-70,
        borderRadius: 50,
    },
    textCard:{
        color: '#fff',
        fontSize: 18,
        marginLeft: 10,
        marginTop:5,
    },
    infoCard:{
        backgroundColor: '#8ea3ffff',
        marginTop:25,
        padding:20,
        height: 140,
        width:350,
        marginLeft:-10,
        borderRadius: 40,
    },
    textInfoCard:{
       color: '#fff',
       fontSize:16,
       marginBottom:5
    },
    buttonCards:{
        marginTop: 10,
        flexDirection: "row",
        justifyContent: "space-between",
    },
    buttonC:{
        backgroundColor: '#fff',
        width: 140,
        height: 50,
        borderRadius: 50,
        alignItems: 'center',
        justifyContent: 'center',
    },
    buttonD:{
        backgroundColor: '#afbefdff',
        width: 140,
        height: 50,
        borderRadius: 50,
        alignItems: 'center',
        justifyContent: 'center',
    },
    buttonSelect:{
        marginTop: 20,
        flexDirection: "row",
        justifyContent: "space-between",
    },
    buttonSOption:{
        backgroundColor: '#fff',
        width: 120,
        height: 50,
        borderRadius: 70,
        alignItems: 'center',
        justifyContent: 'center',
        fontSize:18,
    },
    CardMedico:{
        marginTop: 20,
        flexDirection: "row",
        justifyContent: "space-between",
    },
    eachM:{
        width: 180,
        height: 190,
        borderRadius: 30,
        backgroundColor: '#fff',
        padding:15,
        alignItems:'center',
    },
    fotoD:{
       backgroundColor: '#fff',
        borderRadius: 50,
        width: 50,
        height: 50,
        marginBottom:10
    },
    nome:{
        fontSize: 16,
        fontWeight: 'bold',
        color: '#000',
        textAlign: "center",
    },

    conteudo:{
        fontSize: 14,
        color: '#757575ff',
        marginTop: 5,
        textAlign: "center",
    },
    nav:{
        marginTop: 20,
        flexDirection: "row",
        justifyContent: "space-between",
    },
    navIcon1:{
        backgroundColor: '#6c82e4ff',
        borderRadius: 90,
        height:70,
        width:90,
        alignItems: 'center',
        justifyContent: 'center',
    },
    navIcon2:{
        backgroundColor: '#fff',
        borderRadius: 90,
        height:70,
        width:90,
        alignItems: 'center',
        justifyContent: 'center',
    },
})