import React from 'react';
import { View, Text, Image } from 'react-native';
import { estilos } from '../StyleSheet/estilos';

function Perfil() {
  const autor = 'Talissa Ebsen Teixeira';
  const data = new Date().toLocaleDateString('pt-BR');

  return (
    <View style={estilos.fundo}>
      <Text style={estilos.titulo}>Perfil do Restaurante</Text>
      <Image
        source={require('../../assets/imagens/perfil/logo_perfil.png')}
        style={estilos.imagemTopo}
      />

      <View style={estilos.bloco}>
        <Text style={estilos.subtitulo}>Sabor da Casa</Text>
        <Text style={estilos.item}>- Culinaria italiana e brasileira</Text>
        <Text style={estilos.item}>- Atendimento: 11h as 23h</Text>
        <Text style={estilos.item}>- Telefone: (41) 99517-8841</Text>
        <Text style={estilos.item}>- Email: contato@sabordacasa.com</Text>
        <Text style={estilos.item}>- Instagram: @sabordacasa</Text>
      </View>

      <View style={estilos.rodape}>
        <Text style={estilos.rodapeTexto}>{autor} - {data}</Text>
      </View>
    </View>
  );
}

export default Perfil;
