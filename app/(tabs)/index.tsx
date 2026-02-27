import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  ImageBackground,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
type Weather = {
  temperature: number;
  summary: string;
};

const index = () => {
  var weather: Weather;
  const [isLoading, setLoading] = useState(true);
  const [data, setData] = useState<Weather[]>([]);
  const image = {
    uri: "assets\images\android-icon-background.png",
  };

  const getWeather = async () => {
    try {
      const response = await fetch(
        `https://api.pirateweather.net/forecast/${process.env.EXPO_PUBLIC_PIRATE_WEATHER_API_KEY}/53.57532%2C%2010.01534?extend=hourly&includes=day_night_forecast&units=ca`,
      );
      const json = await response.json();

      weather = {
        temperature: json.currently.temperature,
        summary: json.currently.summary,
      };
      setData([weather]);

      console.log(weather);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const getGraphig = () => {
    let backgroundColor = "blue";

    console.log("test");

    if (!isLoading && data[0].temperature <= 10) {
      backgroundColor = "purple";
    }
    return backgroundColor;
  };

  const ImageOne = () => {
    <SafeAreaProvider>
      <SafeAreaView style={styles.container} edges={["left", "right"]}>
        <ImageBackground source={image} resizeMode="cover" style={styles.image}>
          <Text style={styles.text}>Inside</Text>
        </ImageBackground>
      </SafeAreaView>
    </SafeAreaProvider>;
  };

  useEffect(() => {
    getWeather();
  }, []);

  useEffect(() => {
    getGraphig();
  }, [data]);

  useEffect(() => {
    ImageOne();
  }, []);

  return (
    <View style={{ flex: 1, padding: 24, backgroundColor: getGraphig() }}>
      {isLoading ? (
        <ActivityIndicator />
      ) : (
        <FlatList
          data={data}
          renderItem={({ item }) => (
            <Text>
              {item.temperature}, {item.summary}
            </Text>
          )}
        />
      )}
    </View>
  );
};

export default index;

const styles = StyleSheet.create({
  container: { flex: 1 },
  image: {
    flex: 1,
    justifyContent: "center",
  },
  text: {
    color: "white",
    fontSize: 42,
    lineHeight: 84,
    fontWeight: "bold",
    textAlign: "center",
    backgroundColor: "#000000c0",
  },
});
