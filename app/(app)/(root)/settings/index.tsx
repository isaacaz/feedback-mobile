import { ArrowLeft } from "lucide-react-native";
import { router } from "expo-router";

import { Pressable, View } from "react-native";

import {
  BottomSheet,
  BottomSheetContent,
  BottomSheetHeader,
  BottomSheetOpenTrigger,
  BottomSheetView,
} from "@/components/ui/bottom-sheet.native";
import { Button } from "@/components/ui/button";
import CounterInput from "@/components/ui/counter-input";
import { Text } from "@/components/ui/text";
import { useAppConfigStore } from "@/store/use-app-config";

const msToSeg = (ms: number) => ms / 1000;
const segToMs = (seg: number) => seg * 1000;

const settings = [
  {
    title: "Tiempo de Espera (seg)",
    description:
      "Configura el tiempo de espera después de que el cliente ha calificado su atención.",
  },
  {
    title: "Tiempo de Inactividad (seg)",
    description:
      "Configura el tiempo de inactividad antes de mostrar anuncios si no hay actividad en el dispositivo.",
  },
  {
    title: "Anuncios",
    description:
      "Configura las imagenes de los anuncios que se mostrarán en la aplicación.",
  },
];

const Settings = () => {
  const {
    waitingTimeAfterVoting,
    waitingTimeForInactivity,
    setWaitingTimeAfterVoting,
    setWaitingTimeForInactivity,
    resetStore,
  } = useAppConfigStore();

  return (
    <View className="flex-1 bg-background">
      <Header />

      <View className="mx-4 mt-4 flex-col gap-4">
        <BottomSheet>
          <BottomSheetOpenTrigger className="flex-row items-center justify-between gap-4">
            <View className="flex-1">
              <Text className="font-bold text-lg">{settings[0].title}</Text>
              <Text className="text-gray-500 text-sm">
                {settings[0].description}
              </Text>
            </View>

            <Text>{msToSeg(waitingTimeAfterVoting)} seg.</Text>
          </BottomSheetOpenTrigger>

          <BottomSheetContent>
            <BottomSheetHeader>
              <View>
                <Text className="font-bold text-lg">{settings[0].title}</Text>
              </View>
            </BottomSheetHeader>

            <BottomSheetView className="pt-2">
              <Text className="text-gray-500 text-sm">
                {settings[0].description}
              </Text>

              <View className="items-center justify-center pt-5">
                <CounterInput
                  minValue={5}
                  maxValue={120}
                  value={msToSeg(waitingTimeAfterVoting)}
                  onValueChange={(val) =>
                    setWaitingTimeAfterVoting(segToMs(val))
                  }
                />
              </View>
            </BottomSheetView>
          </BottomSheetContent>
        </BottomSheet>

        <BottomSheet>
          <BottomSheetOpenTrigger className="flex-row items-center justify-between gap-4">
            <View className="flex-1">
              <Text className="font-bold text-lg">{settings[1].title}</Text>
              <Text className="text-gray-500 text-sm">
                {settings[1].description}
              </Text>
            </View>

            <Text>{msToSeg(waitingTimeForInactivity)} seg.</Text>
          </BottomSheetOpenTrigger>

          <BottomSheetContent>
            <BottomSheetHeader>
              <View>
                <Text className="font-bold text-lg">{settings[1].title}</Text>
              </View>
            </BottomSheetHeader>

            <BottomSheetView className="pt-2">
              <Text className="text-gray-500 text-sm">
                {settings[1].description}
              </Text>

              <View className="items-center justify-center pt-5">
                <CounterInput
                  minValue={5}
                  maxValue={120}
                  value={msToSeg(waitingTimeForInactivity)}
                  onValueChange={(val) =>
                    setWaitingTimeForInactivity(segToMs(val))
                  }
                />
              </View>

              <Text className="mt-4 text-gray-500 text-xs">
                Nota: Debes reiniciar la aplicacion para aplicar los cambios
              </Text>
            </BottomSheetView>
          </BottomSheetContent>
        </BottomSheet>

        <Button onPress={() => resetStore()}>
          <Text>Restablecer Valores</Text>
        </Button>
      </View>
    </View>
  );
};

const Header = () => {
  return (
    <View className="flex-row justify-between border-[.5px] border-muted border-b p-4">
      <Pressable
        className=""
        onPress={() => {
          router.back();
        }}
      >
        <ArrowLeft className="text-black" />
      </Pressable>

      <Text className="text-primary">Ajustes</Text>
      <View />
    </View>
  );
};

export default Settings;
