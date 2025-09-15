import { useEffect, useRef, useState } from "react";
import { StyleSheet, View } from "react-native";

import { Button } from "./button";
import { Text } from "./text";

interface CounterInputProps {
  value?: number;
  maxValue?: number;
  minValue?: number;
  onValueChange?: (value: number) => void;
  step?: number;
}

const CounterInput: React.FC<CounterInputProps> = ({
  value = 0,
  maxValue,
  minValue,
  onValueChange = () => {},
  step = 1,
}) => {
  const [counter, setCounter] = useState(minValue || 0);
  const incrementInterval = useRef<NodeJS.Timeout | null>(null);
  const decrementInterval = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    setCounter(value);
  }, [value]);

  const handleIncrement = () => {
    setCounter((prev) => {
      let newValue = prev + step;
      if (maxValue !== undefined) {
        newValue = Math.min(newValue, maxValue);
      }

      onValueChange(newValue);
      return newValue;
    });
  };

  const handleDecrement = () => {
    setCounter((prev) => {
      let newValue = prev - step;
      if (minValue !== undefined) {
        newValue = Math.max(newValue, minValue);
      }

      onValueChange(newValue);
      return newValue;
    });
  };

  const handleLongPressIncrement = () => {
    incrementInterval.current = setInterval(handleIncrement, 100);
  };

  const handleLongPressDecrement = () => {
    decrementInterval.current = setInterval(handleDecrement, 100);
  };

  const stopIncrement = () => {
    if (incrementInterval.current) {
      clearInterval(incrementInterval.current);
      incrementInterval.current = null;
    }
  };

  const stopDecrement = () => {
    if (decrementInterval.current) {
      clearInterval(decrementInterval.current);
      decrementInterval.current = null;
    }
  };

  return (
    <View style={styles.container}>
      <Button
        onPress={handleDecrement}
        onLongPress={handleLongPressDecrement}
        onPressOut={stopDecrement}
      >
        <Text>-</Text>
      </Button>
      <Text style={styles.counterText}>{counter}</Text>
      <Button
        onPress={handleIncrement}
        onLongPress={handleLongPressIncrement}
        onPressOut={stopIncrement}
      >
        <Text>+</Text>
      </Button>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
  },
  button: {
    padding: 10,
    backgroundColor: "#ddd",
    borderRadius: 5,
    margin: 5,
  },
  buttonText: {
    fontSize: 20,
    fontWeight: "bold",
  },
  counterText: {
    fontSize: 20,
    marginHorizontal: 20,
  },
});

export default CounterInput;
