import React, { useEffect, useState } from "react";
import {
    ActivityIndicator,
    FlatList,
    StyleSheet,
    Text,
    View,
} from "react-native";

type Weather = {
  temperature: number;
  summary: string;
};

const index = () => {
  var weather: Weather;
  const [isLoading, setLoading] = useState(true);
  const [data, setData] = useState<Weather[]>([]);

  const getWeather = async () => {
    try {
      const response = await fetch(
        "https://api.pirateweather.net/forecast/kRTsJ6qOfhUs1Z11ILKOoJoaopId1PIs/53.57532%2C%2010.01534?extend=hourly&includes=day_night_forecast&units=ca",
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

    if (!isLoading && data[0].temperature <= 9) {
      backgroundColor = "purple";
    }

    return backgroundColor;
  };

  useEffect(() => {
    getWeather();
  }, []);

  useEffect(() => {
    getGraphig();
  }, [data]);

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

const styles = StyleSheet.create({});
