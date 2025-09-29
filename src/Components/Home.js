import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, Button, StyleSheet, TouchableOpacity } from 'react-native';
import { fetchProdutos, deleteProdutos } from '../Api';

export default function Home({ navigation }) {
  const [registros, setRegistros] = useState([]);

  useEffect(() => {
    fetchProdutos(setRegistros);
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Lista de Produtos</Text>

      <FlatList
        data={registros}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Text style={styles.texto}>{item.nome}</Text>
            <Text style={styles.texto}>Qtd: {item.quantidade}</Text>
            <Text style={styles.texto}>R$ {item.preco}</Text>

            <View style={styles.acoes}>
              <Button
                title="Alterar"
                onPress={() => navigation.navigate('Alterar', { produto: item })}
              />
              <Button
                title="Excluir"
                color="red"
                onPress={() => deleteProdutos(item.id, setRegistros)}
              />
            </View>
          </View>
        )}
      />

      <TouchableOpacity
        style={styles.botao}
        onPress={() => navigation.navigate('Cadastro')}
      >
        <Text style={styles.botaoTexto}>Cadastrar Novo Produto</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  titulo: {
    fontSize: 22,
    marginBottom: 15,
    fontWeight: 'bold',
  },
  item: {
    padding: 15,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    marginBottom: 10,
  },
  texto: {
    fontSize: 16,
  },
  acoes: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  botao: {
    backgroundColor: '#007bff',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 20,
  },
  botaoTexto: {
    color: '#fff',
    fontSize: 16,
  },
});
