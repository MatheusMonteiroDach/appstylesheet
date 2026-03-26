import React from 'react';
import { View, Text, Image, ScrollView } from 'react-native';

function App() {
  return (
    <View style={{ backgroundColor: 'powderblue', flex: 1, padding: 10 }}>
      
      {/* View02 - O Cabeçalho Branco */}
      <View style={{ 
        backgroundColor: 'white', 
        height: '15%', 
        flexDirection: 'row', 
        justifyContent: 'space-between', 
        alignItems: 'center', 
        paddingHorizontal: 20 
      }}>
        
        {/* View05 - O grupo da esquerda (Foto + Nome) */}
        <View style={{ 
          backgroundColor: 'white', 
          flexDirection: 'row', 
          alignItems: 'center' 
        }}>
          {/* Imagem da Esquerda (Simulada com cor ou URI) */}
          <View style={{ width: 40, height: 40, backgroundColor: '#ccc', borderRadius: 20 }} />
          
          <Text style={{ marginLeft: 15 }}>Nome do Paciente</Text>
        </View>

        {/* Imagem da Direita (Seta) corrigida conforme Desafio 04 */}
        <View style={{ width: 18, height: 24, backgroundColor: 'orange' }}>
            {/* Se você tiver a imagem, use: 
            <Image source={require('./seta.png')} style={{ width: 18, height: 24, resizeMode: 'contain' }} /> 
            */}
        </View>

      </View>

      {/* View03 - Conteúdo */}
      <View style={{ backgroundColor: 'green', height: '75%', marginTop: 10 }}>
        <Text>CONTEÚDO</Text>
      </View>

      {/* View04 - Rodapé */}
      <View style={{ backgroundColor: 'black', height: '10%', marginTop: 10, justifyContent: 'center', alignItems: 'center' }}>
        <Text style={{ color: "white" }}>RODAPÉ</Text>
      </View>

    </View>
  );
}

export default App;