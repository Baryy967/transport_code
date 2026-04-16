import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Hotels from './Hotels';
import Auth from './Auth';
import City from './City';
import Home from './Home';
import Services from './Services';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    

    <NavigationContainer>
    
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen name="Home" component={Home} />
        <Stack.Screen name="City" component={City} />
        <Stack.Screen name="Hotels" component={Hotels} />
        <Stack.Screen name="Services" component={Services} />
        <Stack.Screen name="Auth" component={Auth} />

        
        
       
        
      </Stack.Navigator>
    </NavigationContainer>
  );
}