import React from 'react';
import { View, Text, ScrollView, Image } from 'react-native';
import { estilos } from '../StyleSheet/estilos';

function Cardapio() {
  const autor = 'Talissa Ebsen Teixeira';
  const data = new Date().toLocaleDateString('pt-BR');

  return (
    <View style={estilos.fundo}>
      <Text style={estilos.titulo}>Cardápio</Text>
      <ScrollView style={estilos.corpo}>
        <View style={estilos.linhaImagens}>
          <Image
            source={require('../../assets/imagens/cardapio/prato1.jpg')}
            style={estilos.imagemCardapio}
          />
          <Image
            source={require('../../assets/imagens/cardapio/prato2.jpg')}
            style={estilos.imagemCardapio}
          />
        </View>

        <View style={estilos.bloco}>
          <Text style={estilos.subtitulo}>Pratos Principais</Text>
          <Text style={estilos.item}>- Lasanha a bolonhesa</Text>
          <Text style={estilos.item}>- Risoto de camarao</Text>
          <Text style={estilos.item}>- File ao molho madeira</Text>
        </View>

        <View style={estilos.bloco}>
          <Text style={estilos.subtitulo}>Saladas</Text>
          <Text style={estilos.item}>- Caesar salad</Text>
          <Text style={estilos.item}>- Salada tropical</Text>
          <Text style={estilos.item}>- Salada caprese</Text>
        </View>

        <View style={estilos.bloco}>
          <Text style={estilos.subtitulo}>Sobremesas</Text>
          <Text style={estilos.item}>- Petit gateau</Text>
          <Text style={estilos.item}>- Cheesecake de frutas vermelhas</Text>
          <Text style={estilos.item}>- Torta de limao</Text>
        </View>
      </ScrollView>

      <View style={estilos.rodape}>
        <Text style={estilos.rodapeTexto}>{autor} - {data}</Text>
      </View>
    </View>
  );
}

export default Cardapio;
