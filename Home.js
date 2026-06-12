import React from 'react';
import { View, Text } from 'react-native';
import { estilos } from '../StyleSheet/estilos';

function Home() {
  const autor = 'Talissa Ebsen Teixeira';
  const data = new Date().toLocaleDateString('pt-BR');

  return (
    <View style={estilos.fundo}>
      <Text style={estilos.titulo}>Página Home</Text>
      <Text style={estilos.subtitulo}>Bem-vindo(a)</Text>
      <Text style={estilos.texto}>COMPONENTE Tab Navigation</Text>
      <Text style={estilos.texto}>Tema: Restaurante</Text>

      <View style={estilos.rodape}>
        <Text style={estilos.rodapeTexto}>{autor} - {data}</Text>
      </View>
    </View>
  );
}

export default Home;
