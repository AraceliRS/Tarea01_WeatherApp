import { StyleSheet, Text, View, ActivityIndicator, FlatList, Image} from 'react-native';
import {useState,useEffect} from "react"

const API_KEY = "c5074182a158fd71ef21c3eb06d0f130";

const Cell = (props) => (
  <View style={styles.cell}>

    <View style={styles.tempColumn}>
      <Text style={styles.tempText}>{props.temp}°C</Text>
    </View>

    <View style={styles.timeColumn}>
      <Text style={styles.weekDay}>{props.weekDay}</Text>
      <Text style={styles.time}>{props.time}</Text>
    </View>

    <View style={styles.weatherColumn}>
      <Text style={styles.weatherText}>{props.weather}</Text>
      <Image
        source={{ uri: `https://openweathermap.org/img/wn/${props.icon}@2x.png` }}
        style={styles.icon}
        resizeMode="contain"
      />
    </View>
  </View>
);



export default function DataList(props) {
  const [isLoading, setLoading] = useState(true);
  const [data, setData] = useState([]);
  const [error, setError] = useState(null);
  const {ciudad} = props;

  const getData = async () => {
    try {
      setError(null);
      setLoading(true); //Permite que se recargue la pagina después de un error
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/forecast?q=${ciudad}&units=metric&appid=${API_KEY}`
      );
      const json = await response.json();
      (json.cod !== "200") ? setError(json.message || `${response.status}`):setData(json.list); 
    } catch (e) {
      setError(`${e}` )
      console.log(e);
    } finally {
      setLoading(false);
    }
  };

  const getDayName = (dateString) => {
    const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday","Saturday"];
    const date = new Date(dateString);
    return days[date.getDay()];
};

  useEffect(() => {
    getData();
  }, [ciudad]);
  
  //Por si se estan cargando los datos
  if (isLoading) {
    return <ActivityIndicator size="large"/>;
  }

  //Manejo de errores
  if (error) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorText}>Error: {error}</Text>
      </View>
    );
  }

  // FlatList con datos
  return (
    <FlatList
      data={data}
      keyExtractor={(item) => item.dt.toString()}
      renderItem={({ item }) => {
        const [date,time] = item.dt_txt.split(" ");
        const weekDay = getDayName(date);
        return (
          <Cell
          weekDay={weekDay} 
          temp = {item.main.temp}
          day = {date}
          time = {time}
          weather = {item.weather[0].description}
          icon = {item.weather[0].icon}
          />
        )
      }
      }
    />
  );
}

const styles = StyleSheet.create({
  cell: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-evenly",
    backgroundColor: 'rgba(255, 255, 255, 0.25)', //transparency
    borderRadius: 15,
    padding: 10,
    margin:5,
    borderWidth: 2,
    borderColor: 'rgba(165, 183, 240, 0.8)',
    shadowColor: "#000",
    shadowOffset: { width: 1, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
   tempColumn: {
    flex: 1,
    alignItems: "flex-start",
    margin:5,
  },
  timeColumn: {
    flex: 1,
    alignItems: "center",
    margin:5,

  },
  weatherColumn: {
    flex: 1,
    alignItems: "flex-end",
    margin:5,
  },

    tempText: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#3d85c6",
  },
  weekDay: {
    fontSize: 18,
    fontWeight: "600",
    color: "#003366"
  },
  time: {
    fontSize: 14,
    color: "#555",
  },
  weatherText: {
    fontSize: 14,
    color: "#003366",
    textTransform:"capitalize",
    fontWeight:"450",
  },
  icon: {
    width: 60,
    height: 60,
  },
   errorContainer: {
    backgroundColor: 'rgba(255, 0, 0, 0.7)',
    borderRadius: 15,
    alignItems: 'center',
    padding: 30,
    margin: 10,
    borderWidth: 3,
    borderColor: 'white',
  },
  errorText:{
    fontSize: 20,
    color: "white",
    textTransform:"capitalize",
    fontWeight:"bold",
  }

});
