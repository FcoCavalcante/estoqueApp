const API_URL = 'https://apiestoque.webapptech.site/api/produtos';

import { Alert } from 'react-native';

export const fetchProdutos = async (setRegistros) => {
  try {
    const response = await fetch(API_URL);
    if (!response.ok) {
      throw new Error('Erro ao buscar produtos');
    }
    const dados = await response.json();
    setRegistros(dados.data);
  } catch (error) {
    console.error('Erro:', error);
  }
};

export const createProdutos = async (produtoData) => {
  try {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(produtoData),
    });

    return response.json();
  } catch (error) {
    console.error(error);
    return null;
  }
};

export const deleteProdutos = async (id, setRegistros) => {
  try {
    const response = await fetch(`${API_URL}/${id}`, {
      method: 'DELETE',
    });

    if (response.ok) {
      setRegistros((prevRegistros) =>
        prevRegistros.filter((produto) => produto.id !== id)
      );
      Alert.alert('Sucesso', 'Produto deletado com sucesso!');
    }
  } catch (error) {
    console.error(error);
  }
};

export const updateProdutos = async (id, updatedData, navigation) => {
  try {
    const response = await fetch(`${API_URL}/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(updatedData),
    });

    if (response.ok) {
      Alert.alert('Sucesso', 'Produto atualizado!');
      navigation.navigate('Home');
    }
  } catch (error) {
    console.error(error);
  }
};
