import React from "react";
import { View, Text, Image, TouchableOpacity, TextInput } from "react-native";
import { styles } from "./styles_Tela1";
import use from './assets/user.png';
import med from './assets/medico.png';
import medI1 from './assets/medicoIcon.png';
import medI2 from './assets/medIcon.png';

const App = () => { 
  return <View style={styles.container}>
    <View style={styles.header}> 
      <Image
        source={use}
        style={styles.perfil}
        resizeMode="contain"
      />
        <Text style={styles.textPerfil}>
          Bem-vindo, usuário!
        </Text>
    </View> 

      <TextInput 
        style={styles.input}
        placeholder="Procure o Médico..."
      />

      <View style={styles.notes}>
        <Text >Médicos disponíveis</Text>
        <Text >Mais Detalhes</Text>
      </View>

      <View style={styles.cards}>
       <View style={styles.cardLeft}>
      <Text style={styles.textCard}>Pediatria</Text>
      <Text style={styles.textCard}>Doutor Silva</Text>

      <View style={styles.infoCard}> 
        <Text style={styles.textInfoCard}>22 de Novembro </Text>
        <Text style={styles.textInfoCard}>10:00h - 19:00h </Text>

        <View style={styles.buttonCards}>
          <TouchableOpacity activeOpacity={0.7} style={styles.buttonC}>
            <Text>Cancelar</Text>
          </TouchableOpacity>
          <TouchableOpacity activeOpacity={0.7} style={styles.buttonD}>
            <Text>Detalhes</Text>
          </TouchableOpacity>
        </View>
      </View>
  </View>
        <Image
          source={med}
          style={styles.imageMedico}
          resizeMode="contain"
        />
      </View>

      <View style={styles.notes}>
        <Text >Tipos de Atendimentos</Text>
        <Text >Mais Detalhes</Text>
      </View>

      <View style={styles.buttonSelect}>
        <TouchableOpacity activeOpacity={0.7} style={styles.buttonSOption}>
          <Text>Todos</Text>
        </TouchableOpacity>
        <TouchableOpacity activeOpacity={0.7} style={styles.buttonSOption}>
          <Text>Pediatra</Text>
        </TouchableOpacity>
        <TouchableOpacity activeOpacity={0.7} style={styles.buttonSOption}>
          <Text>Clínico Geral</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.CardMedico}>
  
  <View style={styles.eachM}>
      <Image source={medI1} style={styles.fotoD} />
      <Text style={styles.nome}>Dr. Davi Marcos</Text>
      <Text style={styles.conteudo}>Pediatra</Text>
    </View>

    <View style={styles.eachM}>
      <Image source={medI2} style={styles.fotoD} />
      <Text style={styles.nome}>Dr. Anna Lírios</Text>
      <Text style={styles.conteudo}>Psiquiatra</Text>
    </View>

  </View>


      <View style={styles.nav}>
        <TouchableOpacity style={styles.navIcon1}>
          <Text>🏠</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navIcon2}>
          <Text>📅</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navIcon2}>
          <Text>🩶</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navIcon2}>
          <Text>👤</Text>
        </TouchableOpacity>
      </View>

  </View>
}
export default App;
