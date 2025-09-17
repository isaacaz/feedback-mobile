import { useFonts } from "expo-font";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Slot, SplashScreen } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { BottomSheetModalProvider } from "@gorhom/bottom-sheet";
import { Toasts } from "@backpackapp-io/react-native-toast";

import * as React from "react";
import { Theme, ThemeProvider } from "@react-navigation/native";
import { LogBox, Platform } from "react-native";
import { KeyboardProvider } from "react-native-keyboard-controller";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import AsyncStorage from "@react-native-async-storage/async-storage";

import { NAV_THEME } from "~/lib/constants";
import { useAppConfigStore } from "~/store/use-app-config";
import { useColorScheme } from "~/lib/useColorScheme";
import { setAndroidNavigationBar } from "~/lib/android-navigation-bar";
import { IdleProvider } from "~/context/idle";
import { PortalHost } from "~/components/primitives/portal";
import "../global.css";

LogBox.ignoreLogs(["Cannot record touch end without a touch start"]);

const LIGHT_THEME: Theme = {
  dark: false,
  colors: NAV_THEME.light,
  fonts: {
    regular: {
      fontFamily: "",
      fontWeight: "bold",
    },
    medium: {
      fontFamily: "",
      fontWeight: "bold",
    },
    bold: {
      fontFamily: "",
      fontWeight: "bold",
    },
    heavy: {
      fontFamily: "",
      fontWeight: "bold",
    },
  },
};

const DARK_THEME: Theme = {
  dark: true,
  colors: NAV_THEME.dark,
  fonts: {
    regular: {
      fontFamily: "",
      fontWeight: "bold",
    },
    medium: {
      fontFamily: "",
      fontWeight: "bold",
    },
    bold: {
      fontFamily: "",
      fontWeight: "bold",
    },
    heavy: {
      fontFamily: "",
      fontWeight: "bold",
    },
  },
};

export { ErrorBoundary } from "expo-router";

export const unstable_settings = {
  initialRouteName: "(app)/(root)",
};

const queryClient = new QueryClient();

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [fontsLoaded, fontError] = useFonts({
    "Gotham-Black": require("../assets/fonts/Gotham/Gotham-Black.otf"),
    "Gotham-Bold": require("../assets/fonts/Gotham/Gotham-Bold.otf"),
    "Gotham-Book": require("../assets/fonts/Gotham/Gotham-Book.otf"),
    "Gotham-Light": require("../assets/fonts/Gotham/Gotham-Light.otf"),
    "Gotham-Medium": require("../assets/fonts/Gotham/Gotham-Medium.otf"),
    "Gotham-Thin": require("../assets/fonts/Gotham/Gotham-Thin.otf"),
  });

  const { waitingTimeForInactivity } = useAppConfigStore();

  const { colorScheme, setColorScheme, isDarkColorScheme } = useColorScheme();
  const [isColorSchemeLoaded, setIsColorSchemeLoaded] = React.useState(false);

  React.useEffect(() => {
    (async () => {
      const theme = await AsyncStorage.getItem("theme");
      if (Platform.OS === "web") {
        document.documentElement.classList.add("bg-background");
      }
      if (!theme) {
        setAndroidNavigationBar(colorScheme);
        AsyncStorage.setItem("theme", colorScheme);
        setIsColorSchemeLoaded(true);
        return;
      }
      const colorTheme = theme === "dark" ? "dark" : "light";
      setAndroidNavigationBar(colorTheme);
      if (colorTheme !== colorScheme) {
        setColorScheme(colorTheme);

        setIsColorSchemeLoaded(true);
        return;
      }
      setIsColorSchemeLoaded(true);
    })().finally(() => {
      SplashScreen.hideAsync();
    });
  }, []);

  React.useEffect(() => {
    (async () => {
      setColorScheme("light");
    })();
  }, []);
  if (!fontsLoaded || fontError) {
    return null;
  }

  if (!isColorSchemeLoaded) {
    return null;
  }

  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider value={isDarkColorScheme ? DARK_THEME : LIGHT_THEME}>
        <GestureHandlerRootView style={{ flex: 1 }}>
          <IdleProvider timeForInactivity={waitingTimeForInactivity}>
            <StatusBar style={isDarkColorScheme ? "light" : "dark"} />
            <BottomSheetModalProvider>
              <KeyboardProvider>
                <Slot />
              </KeyboardProvider>
              <Toasts />
            </BottomSheetModalProvider>
            <PortalHost />
          </IdleProvider>
        </GestureHandlerRootView>
      </ThemeProvider>
    </QueryClientProvider>
  );
}
