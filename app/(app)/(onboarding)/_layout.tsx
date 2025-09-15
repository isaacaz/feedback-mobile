import * as React from "react";
import * as ExpoStatusBar from "expo-status-bar";
import * as ExpoNavigationBar from "expo-navigation-bar";
import { Href, Redirect, Slot } from "expo-router";

import { useDeviceStore } from "~/store/use-device-store";
import { useRegistrationDeviceStore } from "~/store/use-registration-device-store";

const _layout = () => {
  const { device } = useDeviceStore();
  const { completeRegistration, registeredDevices } =
    useRegistrationDeviceStore();
  const { status = null } = device;

  React.useEffect(() => {
    ExpoStatusBar.setStatusBarHidden(true);
    ExpoNavigationBar.setVisibilityAsync("hidden");
  }, []);

  if (status === "Activo") {
    if (completeRegistration) return <Redirect href={"/"} />;
    return <Redirect href={"/welcome" as Href} />;
  }

  return (
    <>
      <Slot />
    </>
  );
};

export default _layout;
