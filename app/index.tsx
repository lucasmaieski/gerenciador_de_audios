import { Text, View, StyleSheet, TouchableOpacity, FlatList } from 'react-native';

const MUSICAS = [
  { id: '1', titulo: 'Música 01.mp3' },
  { id: '2', titulo: 'Música 02.mp3' },
  { id: '3', titulo: 'Som de Teste.mp3' },
  { id: '4', titulo: 'Áudio Aula.mp3' },
  { id: '5', titulo: 'Podcast 05.mp3' },
  { id: '6', titulo: 'Música 06.mp3' },
  { id: '7', titulo: 'Áudio Aula.mp3' },
  { id: '8', titulo: 'Podcast 05.mp3' },
  { id: '9', titulo: 'Música 06.mp3' },
  { id: '10', titulo: 'Áudio Aula.mp3' },
  { id: '11', titulo: 'Podcast 05.mp3' },
  { id: '12', titulo: 'Música 06.mp3' },
  { id: '13', titulo: 'Áudio Aula.mp3' },
  { id: '14', titulo: 'Podcast 05.mp3' },
  { id: '15', titulo: 'Música 06.mp3' },
  { id: '16', titulo: 'Áudio Aula.mp3' },
  { id: '17', titulo: 'Podcast 05.mp3' },
  { id: '18', titulo: 'Música 06.mp3' },
  { id: '19', titulo: 'Áudio Aula.mp3' },
  { id: '20', titulo: 'Podcast 05.mp3' },
  { id: '21', titulo: 'Música 06.mp3' },
];

export default function Index() {
  return (
    <View style={styles.container}>
      
      {/* TÍTULO DO APLICATIVO NO TOPO */}
      <View style={styles.topo}>
        <Text style={styles.tituloApp}>Organizador e reprodutor de áudios</Text>
      </View>

        <View style={styles.conteudoCentral}>
        <FlatList
            data={MUSICAS}
            keyExtractor={(item, index) => index.toString()}
            // ADICIONA NO TOPO DA LISTA:
            ListHeaderComponent={() => (
                <TouchableOpacity style={styles.itemAddLista}>
                <Text style={styles.textoAddLista}>+ Adicionar Nova Música</Text>
                </TouchableOpacity>
            )}
            renderItem={({ item }) => (
                <TouchableOpacity style={styles.itemMusica}>
                <Text style={styles.textoLista}>{item.titulo}</Text>
                </TouchableOpacity>
            )}
            />
        </View>

      {/* ÁREA DOS BOTÕES (No final da tela) */}
      <View style={styles.areaBotoes}>
        <TouchableOpacity style={styles.botaoSecundario}>
          <Text style={styles.textoBotao}>{"<<"}</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.botaoPlay}>
            <Text style={styles.textoBotaoPlay}>Play/{"\n"}Pause</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.botaoSecundario}>
          <Text style={styles.textoBotao}>{">>"}</Text>
        </TouchableOpacity>
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
    paddingTop: 0, // Espaço para não bater na câmera/notificações do celular
    paddingBottom: 40,
    justifyContent: 'space-between', // Empurra o topo para cima e os botões para baixo
    alignItems: 'center',
  },
  topo: {
    width: '100%',
    paddingHorizontal: 10,
    backgroundColor: 'green',
    borderBottomWidth: 3,
    borderBottomColor: 'white'
  },
  tituloApp: {
    color: '#eeb722',
    fontSize: 20,
    textAlign: 'center',
    marginTop: 40
  },
  textoMusica: {
    color: '#bbbbbb',
    fontSize: 16,
    fontStyle: 'italic',
  },
  areaBotoes: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    gap: 20,
  },
  botaoSecundario: {
    backgroundColor: '#888877',
    borderRadius: 50,
    width: 80,
    height: 60,
    justifyContent: 'center',
    alignItems: 'center'
  },
  botaoPlay: {
    backgroundColor: '#888888',
    borderRadius: 50,
    width: 100,
    height: 80,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.25
  },
  textoBotaoPlay: {
    color: '#000',
    fontSize: 23,
    textAlign: 'center',
    width: '100%'
  },
  textoBotao: {
    color: '#000',
    fontSize: 15,
    width: '100%',
    textAlign: 'center',    
  },
    conteudoCentral: {
    flex: 1,
    width: '90%',           // Ocupa 90% da largura (cria a margem lateral)
    backgroundColor: '#777575', // Cor da "caixa" (um cinza mais claro que o fundo)
    marginVertical: 20,     // Distância do topo e dos botões
    borderRadius: 7,       // Arredonda os cantos da caixa
    borderWidth: 1,         // Borda opcional
    borderColor: '#b6b309',
    overflow: 'hidden',     // Garante que o conteúdo não saia do arredondado
  },
  itemMusica: {
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#b6b309',
    width: '100%',
  },
  textoLista: {
    color: '#021c25',
    fontSize: 15,
  },
  itemAddLista: {
    padding: 5,
    backgroundColor: '#252525', // Cor levemente diferente para destacar
    borderBottomWidth: 1,
    borderBottomColor: '#b6b309', // Linha amarela para separar
    alignItems: 'center',
  },
  textoAddLista: {
    color: '#eeb722',
    fontSize: 12,
  },
});