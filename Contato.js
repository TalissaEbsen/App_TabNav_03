import React from 'react';
import { View, Text } from 'react-native';
import { estilos } from '../styleSheet/estilos';

function Contato() {
  let autor = "Talissa Ebsen";
  let data = "12/06/2026";

  return (
    <View style={estilos.fundo}>
      <Text style={estilos.titulo}>Contato</Text>
      <Text style={estilos.subtitulo}>Informações de Contato</Text>
      <Text>📞 Telefone: (41) 99517-8841</Text>
      <Text>📧 Email: restaurante@email.com</Text>
      <Text>📍 Endereço: Curitiba - PR</Text>

      <View style={estilos.rodape}>
        <Text>{autor} • {data}</Text>
      </View>
    </View>
  );
}

export default Contato;
