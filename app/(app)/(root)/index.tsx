import { toast } from "@backpackapp-io/react-native-toast";
import * as ScreenOrientation from "expo-screen-orientation";
import Constants from "expo-constants";
import * as ExpoNavigationBar from "expo-navigation-bar";
import { Href, Link } from "expo-router";
import { Bolt } from "~/components/icons";
import { ImageBackground } from "expo-image";

import { useEffect, useState } from "react";
import { ScrollView, useWindowDimensions, View } from "react-native";

import { useIsIdle } from "~/context/idle";
import { Level } from "~/modules/levels/data/schema";
import { useRatingCreate } from "~/modules/rating/hooks/use-rating-mutations";
import { useAppConfigStore } from "~/store/use-app-config";
import { useDeviceStore } from "~/store/use-device-store";
import { sleep } from "~/lib/sleep";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "~/components/ui/dialog";
import { AdsCarousel } from "~/modules/shared/components/ads-carousel";
import { Text } from "~/components/ui/text";
import LevelsList from "~/modules/satisfaction-survey/components/levels-list";
import ActiveUserInfo from "~/modules/satisfaction-survey/components/active-user-info";
import { SuccessAnimation } from "~/modules/satisfaction-survey/components/success-animation";

const IndexPage = () => {
  const ratingCreateMutation = useRatingCreate();
  const { device } = useDeviceStore();
  const [showSuccess, setShowSuccess] = useState(false);
  const { isIdle, resetInactivityTimeout } = useIsIdle();
  const { waitingTimeAfterVoting } = useAppConfigStore();
  const { width } = useWindowDimensions();

  const onSendSatisfaction = async (level: Level) => {
    setShowSuccess(true);

    if (!device.department) {
      return toast.error(
        "No se ha asignado un departamento a este dispositivo"
      );
    }

    if (!device.user) {
      return toast.error("No se ha asignado un usuario a este dispositivo");
    }

    ratingCreateMutation.mutate({
      idLevel: level.id,
      scale: level.scale,
      departmentName: device.department?.name ?? "Desconocido",
      levelName: level.name,
      userName: device.user?.name ?? "Desconocido",
      idDepartment: device.department.id,
    });

    await sleep(waitingTimeAfterVoting);
    setShowSuccess(false);
  };

  useEffect(() => {
    (async () => {
      await ScreenOrientation.lockAsync(
        ScreenOrientation.OrientationLock.LANDSCAPE
      );
    })();

    return () => {
      ScreenOrientation.unlockAsync();
    };
  }, []);

  const withAds = width - 50;
  const heightAds = width / 2 - Constants.statusBarHeight;

  ExpoNavigationBar.addVisibilityListener((visibility) => {
    if (visibility.visibility === "visible") {
      console.log("HIDEN");
      ExpoNavigationBar.setVisibilityAsync("hidden");
    }
  });

  return (
    <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
      <ImageBackground
        source={require("~/assets/images/awesome-background.svg")}
        style={{
          flexGrow: 1,
          justifyContent: "center",
          alignItems: "center",
        }}
        contentFit="cover"
      >
        <Dialog
          open={
            (!device.isOnline && !!device?.idUser) ||
            (isIdle && !!device?.idUser)
          }
        >
          <DialogContent
            style={{
              maxWidth: withAds,
              height: heightAds,
            }}
            closable={false}
            className="p-0 m-0 border-transparent border-none shadow-none bg-transparent rounded-2xl overflow-hidden"
          >
            <AdsCarousel width={withAds} height={heightAds} />
          </DialogContent>
        </Dialog>

        <Dialog open={!device.idUser}>
          <DialogContent closable={false} className="sm:max-w-2xl mx-2">
            <DialogHeader>
              <DialogTitle>
                No se ha asignado un usuario a este dispositivo
              </DialogTitle>
              <DialogDescription>
                Antes de calificar la atención al cliente, es importante asignar
                un usuario. Esto garantiza una gestión adecuada de la solicitud.
                Por favor, asigna un usuario para que este sea calificado
              </DialogDescription>
            </DialogHeader>
          </DialogContent>
        </Dialog>

        {!showSuccess ? (
          <>
            <Text
              className="text-4xl text-center mb-10 text-white "
              fontFamily="Bold"
            >
              ¡Califica tu experiencia!
            </Text>

            <LevelsList onSendSatisfaction={onSendSatisfaction} />

            <ActiveUserInfo className="absolute bottom-2 left-2" />
            <View className="absolute top-2 left-2">
              <Link href={"/settings" as Href}>
                <Bolt className="text-muted" />
              </Link>
            </View>
          </>
        ) : (
          <>
            <View
              style={{ width: 200, height: 200 }}
              className="relative items-center justify-center"
            >
              <SuccessAnimation style={{ top: -20 }} />
            </View>
            <Text
              className="text-3xl  md:text-6xl  mb-5 text-white"
              fontFamily="Bold"
            >
              ¡Gracias por tu opinión!
            </Text>
            <Text className="text-2xl text-white text-center mx-2 md:w-2/3">
              Tu opinión es muy importante para nosotros y nos ayuda a mejorar
              constantemente nuestros servicios.
            </Text>
          </>
        )}
      </ImageBackground>
    </ScrollView>
  );
};
export default IndexPage;
