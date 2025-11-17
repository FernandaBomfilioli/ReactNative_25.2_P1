import React from "react";
import { View, Text, Image, TouchableOpacity, TextInput } from "react-native";
import { styles } from "./styles";
import dr from './assets/doutora.png';

const App = () => { 
  return <View style={styles.container}>
    <View style={styles.header}> 
        <TouchableOpacity activeOpacity={0.7} style={styles.back}>
          <Text> ⬅️ </Text>
        </TouchableOpacity>
        <Text style={styles.title}>
          Detalhes do Médico
        </Text>
    </View>

    <View style={styles.apres}>
       <Text style={styles.nameTitle} > Dra. Anna</Text>
       <Image
          source={dr}
          style={styles.imageDr}
          resizeMode="contain"
       /> 
      {/* <Text >R$45/Sessão</Text> */}
    </View>

    <View style={styles.info}>
      <View style={styles.infoItem}>
        <Text style={styles.infoText}>10 anos+</Text>
        <Text style={styles.infoLegend}>Experiência</Text>
      </View>

      <View style={styles.infoItem}>
        <Text style={styles.infoText}>260+</Text>
        <Text style={styles.infoLegend}>Parceiros</Text>
      </View>

      <View style={styles.infoItem}>
       <Text style={styles.infoText}>5k</Text>
        <Text style={styles.infoLegend}>Atendimentos</Text>
      </View>

      <View style={styles.infoItem}>
        <Text style={styles.infoText}>4.9</Text>
        <Text style={styles.infoLegend}>Avaliações</Text>
      </View>
    </View>

    <View style={styles.calendario}>
      <View style={styles.CalenItem}>
       <Text style={styles.semana}>Seg</Text>
        <Text style={styles.dia}>26</Text>
      </View>

      <View style={styles.CalenItem}>
       <Text style={styles.semana}>Ter</Text>
        <Text style={styles.dia}>27</Text>
      </View>
      
      <TouchableOpacity activeOpacity={0.7} style={styles.marcado}>
        <View style={styles.CalenItem}>
          <Text style={styles.semana}>Qua</Text>
          <TouchableOpacity style={styles.dia2}>
          <Text style={styles.dia}>28</Text>
          </TouchableOpacity>
        </View>
      </TouchableOpacity>

      <View style={styles.CalenItem}>
       <Text style={styles.semana}>Qui</Text>
        <Text style={styles.dia}>29</Text>
      </View>

      <View style={styles.CalenItem}>
       <Text style={styles.semana}>Sex</Text>
        <Text style={styles.dia}>30</Text>
      </View>
    </View>

    <View style={styles.horarios}>
      <Text style={styles.horarioTitulo}>Escolha o horário</Text>

       <View style={styles.horariosLinha}>
        <TouchableOpacity activeOpacity={0.7} style={styles.horarioBtn}>
            <Text style={styles.horarioText}>08:00</Text>
        </TouchableOpacity>

        <TouchableOpacity activeOpacity={0.7} style={styles.horarioBtn}>
            <Text style={styles.horarioText}>09:00</Text>
        </TouchableOpacity>

        <TouchableOpacity activeOpacity={0.7} style={styles.horarioBtn}>
            <Text style={styles.horarioText}>10:00</Text>
        </TouchableOpacity>
    </View>

    <View style={styles.horariosLinha}>
        <TouchableOpacity activeOpacity={0.7} style={styles.horarioBtn}>
            <Text style={styles.horarioText}>14:00</Text>
        </TouchableOpacity>

        <TouchableOpacity activeOpacity={0.7} style={styles.horarioBtn}>
            <Text style={styles.horarioText}>15:00</Text>
        </TouchableOpacity>

        <TouchableOpacity activeOpacity={0.7} style={styles.horarioBtn}>
            <Text style={styles.horarioText}>16:00</Text>
        </TouchableOpacity>
    </View>

    <View style={styles.horariosLinha}>
        <TouchableOpacity activeOpacity={0.7} style={styles.horarioBtn}>
            <Text style={styles.horarioText}>14:00</Text>
        </TouchableOpacity>

        <TouchableOpacity activeOpacity={0.7} style={styles.horarioBtn}>
            <Text style={styles.horarioText}>15:00</Text>
        </TouchableOpacity>

        <TouchableOpacity activeOpacity={0.7} style={styles.horarioBtn}>
            <Text style={styles.horarioText}>16:00</Text>
        </TouchableOpacity>
    </View>
    </View>

    <TouchableOpacity activeOpacity={0.7} style={styles.buttonConfirmar}>
          <Text style={styles.buttonC}>Confirmar</Text>
    </TouchableOpacity>

      

  </View>
}
export default App;
