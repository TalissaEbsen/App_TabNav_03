import { StyleSheet } from 'react-native';

export const estilos = StyleSheet.create({
  fundo: {
    flex: 1,
    backgroundColor: '#f3eadf',
    padding: 20
  },
  titulo: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#7a2f1d',
    textAlign: 'center',
    marginBottom: 12
  },
  subtitulo: {
    fontSize: 22,
    color: '#2f1f18',
    marginBottom: 8,
    fontWeight: '700'
  },
  texto: {
    fontSize: 18,
    color: '#444',
    textAlign: 'center'
  },
  corpo: {
    marginVertical: 10
  },
  linhaImagens: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
    gap: 10
  },
  imagemCardapio: {
    width: '48%',
    height: 110,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#e3d1bf',
    backgroundColor: '#efe7dc'
  },
  imagemTopo: {
    width: '100%',
    height: 130,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e3d1bf',
    backgroundColor: '#efe7dc',
    marginBottom: 12
  },
  bloco: {
    backgroundColor: '#fff9f2',
    borderRadius: 12,
    padding: 14,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#e3d1bf'
  },
  item: {
    fontSize: 17,
    color: '#3a2f2a',
    marginBottom: 6
  },
  status: {
    marginTop: 6,
    fontSize: 15,
    color: '#7a2f1d',
    fontWeight: '600'
  },
  rodape: {
    backgroundColor: '#7a2f1d',
    padding: 10,
    marginTop: 20,
    alignItems: 'center',
    borderRadius: 8
  },
  rodapeTexto: {
    color: '#fff5ea',
    fontWeight: '600'
  }
});
