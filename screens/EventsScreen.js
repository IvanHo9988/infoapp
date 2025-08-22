import { View, Text, Pressable } from "react-native";
import { createStackNavigator } from '@react-navigation/stack';
import EventsSecondScreen from "./EventsSecondScreen";


const EventsScreen = ({ navigation }) => (
  <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
    <Text>Events!</Text>
    <Pressable
      onPress={() => navigation.navigate('EventsSecond')}
      style={{ 
        padding: 10, 
        backgroundColor: 'lightblue', 
        borderRadius: 5 
      }}>
      <Text>Go to Second Screen!</Text>
    </Pressable>
  </View>
);

const Stack = createStackNavigator();

const EventsStack = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Events" component={EventsScreen} />
      <Stack.Screen name="EventsSecond" component={EventsSecondScreen} />
    </Stack.Navigator>
  )
}
export default EventsStack;