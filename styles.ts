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
        // justifyContent: 'space-between',
        marginBottom: 5
    },
    back:{
       height: 50,
       width:50,
       borderRadius: 50,
       backgroundColor: '#fff',
       alignItems: 'center',
       justifyContent: 'center'
    },
    title:{
       fontSize: 18,
       fontWeight: 'bold',
       marginLeft: 60
    },
    apres:{
       flexDirection: "row",
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 15
    },
    nameTitle:{
      fontSize: 22,
      fontWeight: 'bold'
    },
    imageDr:{
       height:150,
       width:150
    },
    info: {
        backgroundColor: '#b2c4ffd3',
        height: 80,
        width: 360,
        borderRadius: 20,
        flexDirection: "row",
        alignItems: 'center',
        justifyContent: 'space-around',
    },
        infoItem: {
        alignItems: "center",
        justifyContent: "center",
    },
        infoText: {
        fontSize: 17,
        fontWeight: 'bold',
    },
        infoLegend: {
        fontSize: 12,
        marginTop: 1,
    },
    calendario:{
        marginTop:20,
        height: 80,
        width: 360,
        flexDirection: "row",
        alignItems: 'center',
        justifyContent: 'space-around',
    },
        CalenItem:{
        alignItems: "center",
        justifyContent: "center",
    },
    semana:{
        fontSize: 17,
    },
    dia:{
        fontSize: 17,
        marginTop: 15,
    },
    marcado:{
        backgroundColor: '#6c82e4ff',
        height: 90,
        width: 50,
        borderRadius: 40,
        alignItems: 'center',
        justifyContent: 'center'
    },
    dia2:{
        backgroundColor: '#fff',
        borderRadius: 40,
        height: 40,
        width: 40,
        alignItems: 'center',
        justifyContent: 'center'
    },
    horarios: {
        marginTop: 30,
        backgroundColor: '#fff',
        height: 250,
        width: 360,
        borderRadius: 20,
        padding: 15,
        alignItems: 'center'
    },
    horarioTitulo: {
        fontSize: 17,
        fontWeight: 'bold',
        marginBottom: 15,
    },
    horariosLinha: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        width: '100%',
        marginBottom: 15,
    },
    horarioBtn: {
        marginTop:10,
        backgroundColor: '#8ea3ff2a',
        paddingVertical: 10,
        paddingHorizontal: 25,
        borderRadius: 20,
    },
    horarioText: {
        fontSize: 16,
    },
    buttonConfirmar:{
        marginTop: 40,
        backgroundColor: '#8798e0ff',
        height: 60,
        width: 360,
        borderRadius: 60,
        alignItems: 'center',
        justifyContent: 'center'
    },
    buttonC:{
        color: '#fff',
        fontSize: 17,
    }
})