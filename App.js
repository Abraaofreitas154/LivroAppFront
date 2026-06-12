import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  Alert,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
  StatusBar,
} from 'react-native';

// ⚠️ ATENÇÃO:
// - Emulador Android: use 'http://10.0.2.2:3000/livros'
// - Celular físico (Expo Go): use o IP da sua máquina, ex: 'http://192.168.1.10:3000/livros'
// - Web/iOS Simulator: 'http://localhost:3000/livros' costuma funcionar
const API_URL = 'http://localhost:3000/livros';

export default function App() {
  const [livros, setLivros] = useState([]);
  const [titulo, setTitulo] = useState('');
  const [autor, setAutor] = useState('');
  const [ano, setAno] = useState('');
  const [editando, setEditando] = useState(null);
  const [carregando, setCarregando] = useState(false);

  useEffect(() => {
    buscarLivros();
  }, []);

  async function buscarLivros() {
    setCarregando(true);
    try {
      const res = await fetch(API_URL);
      const data = await res.json();
      setLivros(data);
    } catch (e) {
      Alert.alert(
        'Erro de conexão',
        'Não foi possível conectar ao servidor.\n\nVerifique se o backend está rodando e se o IP em API_URL está correto.'
      );
    } finally {
      setCarregando(false);
    }
  }

  function preencherFormulario(livro) {
    setEditando(livro);
    setTitulo(livro.titulo);
    setAutor(livro.autor);
    setAno(String(livro.ano));
  }

  function limparFormulario() {
    setEditando(null);
    setTitulo('');
    setAutor('');
    setAno('');
  }

  async function salvar() {
    if (!titulo.trim() || !autor.trim() || !ano.trim()) {
      Alert.alert('Atenção', 'Preencha todos os campos.');
      return;
    }

    const body = { titulo, autor, ano };

    try {
      if (editando) {
        await fetch(`${API_URL}/${editando.id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(body),
        });
      } else {
        await fetch(API_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(body),
        });
      }
      limparFormulario();
      buscarLivros();
    } catch (e) {
      Alert.alert('Erro', 'Não foi possível salvar o livro.');
    }
  }

  function excluir(id) {
    Alert.alert('Excluir livro', 'Tem certeza que deseja excluir este livro?', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Excluir',
        style: 'destructive',
        onPress: async () => {
          try {
            await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
            buscarLivros();
          } catch (e) {
            Alert.alert('Erro', 'Não foi possível excluir o livro.');
          }
        },
      },
    ]);
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
      >
        <Text style={styles.titulo}>📚 Minha Biblioteca</Text>

        {/* Formulário */}
        <View style={styles.form}>
          <TextInput
            style={styles.input}
            placeholder="Título do livro"
            placeholderTextColor="#999"
            value={titulo}
            onChangeText={setTitulo}
          />
          <TextInput
            style={styles.input}
            placeholder="Autor"
            placeholderTextColor="#999"
            value={autor}
            onChangeText={setAutor}
          />
          <TextInput
            style={styles.input}
            placeholder="Ano de publicação"
            placeholderTextColor="#999"
            value={ano}
            onChangeText={setAno}
            keyboardType="numeric"
            maxLength={4}
          />

          <TouchableOpacity
            style={[styles.botao, editando ? styles.botaoEditar : styles.botaoAdicionar]}
            onPress={salvar}
          >
            <Text style={styles.botaoTexto}>
              {editando ? '💾  Salvar Edição' : '➕  Adicionar Livro'}
            </Text>
          </TouchableOpacity>

          {editando && (
            <TouchableOpacity onPress={limparFormulario}>
              <Text style={styles.cancelar}>✕ Cancelar edição</Text>
            </TouchableOpacity>
          )}
        </View>

        {/* Lista */}
        {carregando ? (
          <ActivityIndicator size="large" color="#6C47FF" style={{ marginTop: 30 }} />
        ) : livros.length === 0 ? (
          <Text style={styles.vazio}>Nenhum livro cadastrado ainda.</Text>
        ) : (
          <FlatList
            data={livros}
            keyExtractor={(item) => String(item.id)}
            contentContainerStyle={{ paddingBottom: 20 }}
            renderItem={({ item }) => (
              <View style={styles.card}>
                <View style={styles.cardInfo}>
                  <Text style={styles.cardTitulo}>{item.titulo}</Text>
                  <Text style={styles.cardSub}>{item.autor} • {item.ano}</Text>
                </View>
                <View style={styles.cardAcoes}>
                  <TouchableOpacity onPress={() => preencherFormulario(item)} style={styles.acaoBtn}>
                    <Text style={styles.icone}>✏️</Text>
                  </TouchableOpacity>
                  <TouchableOpacity onPress={() => excluir(item.id)} style={styles.acaoBtn}>
                    <Text style={styles.icone}>🗑️</Text>
                  </TouchableOpacity>
                </View>
              </View>
            )}
          />
        )}
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F2F2F7',
    paddingHorizontal: 16,
    paddingTop: Platform.OS === 'android' ? 40 : 10,
  },
  titulo: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#1C1C1E',
    marginVertical: 16,
  },
  form: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 2,
  },
  input: {
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 8,
    padding: 12,
    fontSize: 15,
    marginBottom: 10,
    color: '#1C1C1E',
    backgroundColor: '#FAFAFA',
  },
  botao: {
    borderRadius: 8,
    padding: 14,
    alignItems: 'center',
    marginBottom: 6,
  },
  botaoAdicionar: {
    backgroundColor: '#6C47FF',
  },
  botaoEditar: {
    backgroundColor: '#FF8C00',
  },
  botaoTexto: {
    color: '#FFF',
    fontWeight: 'bold',
    fontSize: 15,
  },
  cancelar: {
    textAlign: 'center',
    color: '#999',
    marginTop: 4,
    fontSize: 13,
  },
  vazio: {
    textAlign: 'center',
    color: '#AEAEB2',
    marginTop: 40,
    fontSize: 15,
  },
  card: {
    backgroundColor: '#FFF',
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  cardInfo: {
    flex: 1,
  },
  cardTitulo: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1C1C1E',
  },
  cardSub: {
    fontSize: 13,
    color: '#8E8E93',
    marginTop: 2,
  },
  cardAcoes: {
    flexDirection: 'row',
    gap: 8,
  },
  acaoBtn: {
    padding: 6,
  },
  icone: {
    fontSize: 20,
  },
});
