import { StyleSheet, Text, View, TextInput, ScrollView} from 'react-native';
import {useState,useEffect} from "react"
import DataList from "./components/DataList"
import {SafeAreaView, SafeAreaProvider} from 'react-native-safe-area-context';



export default function App() {
  const [city, setCity] = useState("Hermosillo")
  const [text, setText] = useState("Hermosillo")

  useEffect(() => {
    const timer = setTimeout(() => {
      setCity(text);
    }, 1000);

    return () => clearTimeout(timer);
  }, [text]);
 
   return (
    <SafeAreaProvider>

    <SafeAreaView style={styles.container}> 
      <View style={styles.containerInput}>
        <Text style={styles.label}> Write your city here: </Text>
        <TextInput
          placeholder="Escribe tu ciudad aquí"
          placeholderTextColor="#ccc"
          value={text}
          onChangeText={setText}
          style={styles.input}
        />
      </View>
      <ScrollView style={styles.containerScroll}>
        <Text style={styles.cityName}>{city}</Text>
        <DataList ciudad={city} />
      </ScrollView>
    </SafeAreaView>

    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container:{
    flex: 1,

  },
  containerScroll: {
    flex: 1,             
    backgroundColor: "#b3e5fc", 
    padding: 4,
  },
  containerInput:{
    flexDirection:"row",
    alignItems:"center",
    justifyContent:"space-evenly",
    backgroundColor: "#fff",
    paddingHorizontal: 15,
    paddingVertical: 7,
    margin: 5,
  }, label: {
    fontSize: 14,
    fontWeight: "600",
    color: "#333",
    marginRight: 10,
  },
  input: {
    flex: 0.8,
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 12,
    borderWidth: 2,
    borderColor: "#e0e0e0",
    fontSize:15,
  },
  cityName: {
    fontSize: 32,
    fontWeight: "bold",
    marginVertical: 10,
    textAlign: "center",
    color:"#003366",
  },
});