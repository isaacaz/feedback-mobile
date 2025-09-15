import * as ExpoNavigationBar from "expo-navigation-bar";
import * as ExpoStatusBar from "expo-status-bar";
import { Href, Redirect, Slot } from "expo-router";

import * as React from "react";
import { AppState } from "react-native";

import { useDeviceStore } from "~/store/use-device-store";
import { useRegistrationDeviceStore } from "~/store/use-registration-device-store";

const Layout = () => {
  const { device } = useDeviceStore();

  const { registeredDevices } = useRegistrationDeviceStore();
  const { status = null } = device;

  React.useEffect(() => {
    const handleAppStateChange = (nextAppState: any) => {
      if (nextAppState === "active") {
      }
    };

    const appStateSubscription = AppState.addEventListener(
      "change",
      handleAppStateChange
    );

    return () => {
      appStateSubscription.remove();
    };
  }, []);

  React.useEffect(() => {
    ExpoStatusBar.setStatusBarHidden(true);
    ExpoNavigationBar.setVisibilityAsync("hidden");
  }, []);

  const existsRegisteredDevices = registeredDevices.length > 0;

  if (!device?.id && existsRegisteredDevices) {
    return <Redirect href={"/devices" as Href} />;
  }

  if (!status && !existsRegisteredDevices) {
    return <Redirect href={"/get-started" as Href} />;
  }

  if (status === "Pendiente" || status === "Inactivo") {
    return <Redirect href={"/confirmation" as Href} />;
  }

  return <Slot />;
};

export default Layout;
