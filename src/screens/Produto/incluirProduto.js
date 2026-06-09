import { StatusBar } from 'expo-status-bar';
import { useNavigation } from '@react-navigation/native';
import { useState, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  Alert
} from 'react-native';

import { Picker } from '@react-native-picker/picker';

import api from '../../api/api';

export default function IncluirProduto() {
  const navigation = useNavigation();

  const [nomeProduto, setNomeProduto] = useState('');
  const [valorProduto, setValorProduto] = useState('');
  const [categorias, setCategorias] = useState([]);
  const [categoriaId, setCategoriaId] = useState(null);

  useEffect(() => {
    async function carregarCategorias() {
      try {
        const response = await api.get('/categorias');
        setCategorias(response.data.result);
      } catch (error) {
        console.log(error);
        Alert.alert(
          'Erro',
          'Não foi possível carregar as categorias'
        );
      }
    }

    carregarCategorias();
  }, []);

  async function salvar() {
    if (!nomeProduto || nomeProduto.trim().length < 3) {
      Alert.alert(
        'Atenção',
        'Informe corretamente o nome do produto'
      );
      return;
    }

    if (!categoriaId) {
      Alert.alert(
        'Atenção',
        'Selecione uma categoria'
      );
      return;
    }

    if (!valorProduto || Number(valorProduto) <= 0) {
      Alert.alert(
        'Atenção',
        'Informe um valor válido'
      );
      return;
    }

    try {
    
      await api.post('/produtos', {
        nome: nomeProduto,
        valor: Number(valorProduto),
        idCategoria: categoriaId 
      });

      Alert.alert(
        'Sucesso',
        'Produto cadastrado com sucesso'
      );

      navigation.goBack();

    } catch (error) {
      console.log(error);
      Alert.alert(
        'Erro',
        'Não foi possível cadastrar o produto'
      );
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Incluir Produto</Text>

      <StatusBar style="auto" />

      <TextInput
        placeholder="Digite o nome do produto"
        value={nomeProduto}
        onChangeText={setNomeProduto}
        style={styles.input}
      />

      <TextInput
        placeholder="Digite valor do produto"
        value={valorProduto}
        style={styles.input}
        keyboardType="numeric"
        onChangeText={(text) => {
          const cleaned = text.replace(/[^0-9.]/g, '');
          const parts = cleaned.split('.');
          if (parts.length > 2) return;
          setValorProduto(cleaned);
        }}
      />

      <View style={styles.pickerContainer}>
        <Picker
          selectedValue={categoriaId}
          onValueChange={(itemValue) =>
            setCategoriaId(itemValue)
          }
          style={styles.picker}
        >
          <Picker.Item
            label="Selecione uma categoria"
            value={null}
          />

          {/* AJUSTADO: Se a sua API de categorias também retornar letras minúsculas, altere para cat.id e cat.nome */}
          {categorias.map((cat) => (
            <Picker.Item
              key={cat.id || cat.Id}
              label={cat.nome || cat.Nome}
              value={cat.id || cat.Id}
            />
          ))}
        </Picker>
      </View>

      <TouchableOpacity
        style={[styles.button, styles.cancelButton]}
        onPress={() => navigation.goBack()}
      >
        <Text style={styles.textButton}>
          Cancelar
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.button, styles.saveButton]}
        onPress={salvar}
      >
        <Text
          style={[
            styles.textButton,
            { color: '#fff' }
          ]}
        >
          Salvar
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
  },
  titulo: {
    marginTop: 25,
    marginBottom: 25,
    fontSize: 16,
    fontWeight: 'bold'
  },
  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 10,
    padding: 10,
    marginBottom: 16,
    width: '95%',
    height: 50
  },
  button: {
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 8,
    marginLeft: 8,
    width: '95%',
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 10
  },
  cancelButton: {
    backgroundColor: "#eee",
  },
  saveButton: {
    backgroundColor: "#4CAF50",
  },
  pickerContainer: {
    width: '95%',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 12,
    marginBottom: 16,
  },
  textButton: {
    fontSize: 16
  }
});