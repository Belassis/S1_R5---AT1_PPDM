import { StatusBar } from 'expo-status-bar';
import { useState, useEffect, useCallback } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  FlatList,
  Alert
} from 'react-native';
import { useNavigation, useFocusEffect } from '@react-navigation/native';

import api from '../../api/api';

export default function ProdutoScreen() {
  const navigation = useNavigation();

  const [produtos, setProdutos] = useState([]);

  useEffect(() => {
    const setup = async () => {
      await loadData();
    };

    setup();
  }, []);

  useFocusEffect(
    useCallback(() => {
      async function load() {
        await loadData();
      }

      load();
    }, [])
  );

  async function loadData() {
    try {
      const response = await api.get('/produtos');

      // Armazena a lista de produtos retornada da API
      setProdutos(response.data.result);

    } catch (error) {
      console.log(error);
      Alert.alert(
        'Erro',
        'Não foi possível carregar os produtos'
      );
    }
  }

  async function handleDelete(id) {
    Alert.alert(
      'Confirmação',
      'Deseja realmente excluir este produto?',
      [
        {
          text: 'Cancelar',
          style: 'cancel'
        },
        {
          text: 'Excluir',
          style: 'destructive',
          onPress: async () => {
            try {
              // AJUSTADO: Usando o ID correto na rota de delete
              await api.delete(`/produtos/${id}`);
              await loadData();

            } catch (error) {
              console.log(error);
              Alert.alert(
                'Erro',
                'Não foi possível excluir o produto'
              );
            }
          }
        }
      ]
    );
  }

  function openEdit(item) {
    navigation.navigate('ProdutoScreenEditar', {
      produto: item
    })
  };

    return (
      <View style={styles.container}>
        <StatusBar style="auto" />

        <View style={styles.header}>
          <Text style={styles.titleScreen}>
            Gestão de produtos
          </Text>

          <TouchableOpacity
            style={styles.addButton}
            onPress={() =>
              navigation.navigate('ProdutoScreenIncluir')
            }
          >
            <Text style={styles.addButtonText}>
              + Novo
            </Text>
          </TouchableOpacity>
        </View>

        <FlatList
          data={produtos}
          keyExtractor={(item) => String(item.id)}
          contentContainerStyle={{ paddingBottom: 20 }}
          renderItem={({ item }) => (
            <View style={styles.card}>

              <View style={styles.sideBar} />

              <View style={styles.cardInner}>

                <View style={styles.cardContent}>

                  <Text style={styles.title}>
                    ID: {item.id}
                  </Text>

                  <Text style={styles.title}>
                    Produto: {item.nome}
                  </Text>

                  <Text style={styles.title}>
                    Valor R$: {item.valor}
                  </Text>

                  <Text style={styles.title}>
                    Categoria: {item.idCategoria}
                  </Text>
                </View>

                <View style={styles.actions}>

                  <TouchableOpacity
                    style={[styles.iconButton]}
                    onPress={() => openEdit(item)}
                  >
                    <Text style={styles.iconText}>
                      ✏️ Editar
                    </Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={[styles.iconButton]}

                    onPress={() => handleDelete(item.id)}
                  >
                    <Text style={styles.iconText}>
                      🗑️ Excluir
                    </Text>
                  </TouchableOpacity>

                </View>

              </View>

            </View>
          )}
        />
      </View>
    );
  }

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: '#fff',
    },
    sideBar: {
      width: 6,
      backgroundColor: "#2aa417",
    },
    cardInner: {
      flex: 1,
      padding: 16,
    },
    header: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      paddingHorizontal: 16,
      paddingTop: 20,
    },
    titleScreen: {
      fontSize: 18,
      fontWeight: "bold",
      color: "#1E293B",
    },
    addButton: {
      backgroundColor: "#4CAF50",
      paddingVertical: 6,
      paddingHorizontal: 12,
      borderRadius: 20,
    },
    addButtonText: {
      color: "#fff",
      fontWeight: "600",
      fontSize: 14,
    },
    card: {
      flexDirection: 'row',
      width: '95%',
      backgroundColor: "#ffffff",
      borderRadius: 12,
      marginTop: 12,
      marginHorizontal: 10,
      overflow: 'hidden',
      shadowColor: "#000",
      shadowOpacity: 0.1,
      shadowRadius: 6,
      shadowOffset: {
        width: 0,
        height: 3
      },
      elevation: 4,
    },
    cardContent: {
      marginBottom: 12,
    },
    title: {
      fontSize: 14,
      fontWeight: "600",
      color: "#333",
    },
    actions: {
      flexDirection: "row",
      justifyContent: "flex-end",
    },
    iconButton: {
      backgroundColor: "#F5F5F5",
      paddingVertical: 10,
      paddingHorizontal: 12,
      borderRadius: 8,
      marginLeft: 8
    },
    iconText: {
      fontWeight: "600",
    }
  });