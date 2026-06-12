import React from 'react';
import { View, Text, ScrollView, Image } from 'react-native';
import { estilos } from '../StyleSheet/estilos';

function Pedidos() {
  const autor = 'Talissa Ebsen Teixeira';
  const data = new Date().toLocaleDateString('pt-BR');

  return (
    <View style={estilos.fundo}>
      <Text style={estilos.titulo}>Pedidos</Text>
      <Image
        source={require('../../assets/imagens/pedidos/delivery.png')}
        style={estilos.imagemTopo}
      />

      <ScrollView style={estilos.corpo}>
        <View style={estilos.bloco}>
          <Text style={estilos.subtitulo}>Mesa 07</Text>
          <Text style={estilos.item}>- 2x File ao molho madeira</Text>
          <Text style={estilos.item}>- 1x Suco de laranja</Text>
          <Text style={estilos.status}>Status: Em preparo</Text>
        </View>

        <View style={estilos.bloco}>
          <Text style={estilos.subtitulo}>Mesa 12</Text>
          <Text style={estilos.item}>- 1x Risoto de camarao</Text>
          <Text style={estilos.item}>- 1x Agua sem gas</Text>
          <Text style={estilos.status}>Status: A caminho</Text>
        </View>

        <View style={estilos.bloco}>
          <Text style={estilos.subtitulo}>Delivery #1203</Text>
          <Text style={estilos.item}>- 1x Lasanha a bolonhesa</Text>
          <Text style={estilos.item}>- 1x Torta de limao</Text>
          <Text style={estilos.status}>Status: Entregue</Text>
        </View>
      </ScrollView>

      <View style={estilos.rodape}>
        <Text style={estilos.rodapeTexto}>{autor} - {data}</Text>
      </View>
    </View>
  );
}

export default Pedidos;
