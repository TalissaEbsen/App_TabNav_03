import { StatusBar } from 'react-native';
import Cardapio from './src/Telas/Cardapio';
import Pedidos from './src/Telas/Pedidos';
import Perfil from './src/Telas/Perfil';

import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { MaterialIcons } from '@expo/vector-icons';

function App() {
  const Tab = createBottomTabNavigator();

  return (
    <NavigationContainer>
      <StatusBar barStyle="light-content" backgroundColor="#7a2f1d" />
      <Tab.Navigator
        screenOptions={{
          headerShown: false,
          tabBarActiveBackgroundColor: '#f5c26b',
          tabBarActiveTintColor: '#1f1f1f',
          tabBarInactiveTintColor: '#7f7f7f',
          tabBarLabelPosition: 'below-icon',
          tabBarLabelStyle: { fontSize: 13, marginBottom: 3 },
          tabBarStyle: { height: 60 }
        }}
      >
        <Tab.Screen
          name="Cardápio"
          component={Cardapio}
          options={{
            tabBarIcon: ({ color, size }) => (
              <MaterialIcons name="restaurant-menu" size={size} color={color} />
            )
          }}
        />
        <Tab.Screen
          name="Pedidos"
          component={Pedidos}
          options={{
            tabBarIcon: ({ color, size }) => (
              <MaterialIcons name="receipt-long" size={size} color={color} />
            )
          }}
        />
        <Tab.Screen
          name="Perfil"
          component={Perfil}
          options={{
            tabBarIcon: ({ color, size }) => (
              <MaterialIcons name="storefront" size={size} color={color} />
            )
          }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}

export default App;
