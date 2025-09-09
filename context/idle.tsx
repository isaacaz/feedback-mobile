import {
  type PropsWithChildren,
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { PanResponder, View } from "react-native";

const IsIdleContext = createContext(
  {} as {
    isIdle: boolean;
    resetInactivityTimeout: () => void;
  }
);

export const IdleProvider = ({
  timeForInactivity = 30000,
  children,
}: PropsWithChildren<{ timeForInactivity?: number }>) => {
  const timerId = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [isIdle, setIsIdle] = useState(false);

  const resetInactivityTimeout = useCallback(() => {
    if (timerId.current) {
      clearTimeout(timerId.current as any);
    }
    setIsIdle(false);

    timerId.current = setTimeout(() => {
      setIsIdle(true);
    }, timeForInactivity);
  }, [timeForInactivity]);

  useEffect(() => {
    resetInactivityTimeout();
    return () => {
      if (timerId.current) {
        clearTimeout(timerId.current as any);
      }
    };
  }, [resetInactivityTimeout]);

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponderCapture: () => {
        resetInactivityTimeout();
        return false;
      },
      onMoveShouldSetPanResponderCapture: () => {
        resetInactivityTimeout();
        return false;
      },
    })
  ).current;

  return (
    <IsIdleContext.Provider value={{ isIdle, resetInactivityTimeout }}>
      <View style={{ flex: 1 }} {...panResponder.panHandlers}>
        {children}
      </View>
    </IsIdleContext.Provider>
  );
};

export const useIsIdle = () => {
  return useContext(IsIdleContext);
};
