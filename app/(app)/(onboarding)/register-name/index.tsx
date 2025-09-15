import { toast } from "@backpackapp-io/react-native-toast";
import { Href, router } from "expo-router";
import { ChevronRight } from "~/components/icons";

import { View } from "react-native";
import {
  KeyboardGestureArea,
  useKeyboardHandler,
} from "react-native-keyboard-controller";
import Reanimated, {
  useAnimatedStyle,
  useSharedValue,
} from "react-native-reanimated";

import { Button } from "~/components/ui/button";
import { Input } from "~/components/ui/input";
import { Text } from "~/components/ui/text";
import { useDeviceCreate } from "~/modules/devices/hooks/use-device-mutations";
import { DeviceNameAnimation } from "~/modules/onboarding/components/device-name-animation";
import { useDeviceStore } from "~/store/use-device-store";
import { useRegistrationDeviceStore } from "~/store/use-registration-device-store";

const useKeyboardAnimation = () => {
  const progress = useSharedValue(0);
  const height = useSharedValue(0);

  useKeyboardHandler({
    onMove: (e) => {
      "worklet";

      progress.value = e.progress;
      height.value = e.height;
    },
    onInteractive: (e) => {
      "worklet";

      progress.value = e.progress;
      height.value = e.height;
    },
  });

  return { height, progress };
};

const RegisterNamePage = () => {
  const { name, setName } = useRegistrationDeviceStore();
  const { setId } = useDeviceStore();

  const deviceCreateMutation = useDeviceCreate();
  const isLoading = deviceCreateMutation.isPending;

  const { height } = useKeyboardAnimation();

  const scrollViewStyle = useAnimatedStyle(
    () => ({
      transform: [{ translateY: -height.value }],
    }),
    []
  );
  const onNextStep = async () => {
    if (!name) return toast.error("Dale un nombre al dispositivo");
    const id = await deviceCreateMutation.mutateAsync();
    if (id) {
      setId(id);
      router.replace("/confirmation" as Href);
    }
  };

  return (
    <KeyboardGestureArea interpolator="linear" style={{ flex: 1 }}>
      <Reanimated.ScrollView
        showsVerticalScrollIndicator={false}
        style={[scrollViewStyle]}
        contentContainerClassName={"grow bg-primary-100"}
      >
        <View className={"flex-1 items-center justify-center gap-5"}>
          <View className="mx-2 max-w-6xl flex-col items-center gap-10">
            <DeviceNameAnimation />

            <Text
              className="text-center text-3xl md:text-6xl "
              fontFamily="Black"
            >
              Asigna un nombre al dispositivo
            </Text>
            <Text className="ext-xl text-center md:text-4xl" fontFamily="Light">
              Proporciona un nombre identificativo a este dispositivo, como
              "Caja #1", "Caja-1", "C-1"
            </Text>
          </View>

          <Input
            className="w-3/4 md:w-1/2"
            placeholder="Nombre del dispositivo"
            value={name}
            onChangeText={setName}
          />
        </View>

        <View className="flex-row items-center justify-between p-4">
          <View className="flex-row justify-center gap-2">
            <View className="h-4 w-4 rounded-full bg-white" />
            <View className="h-4 w-4 rounded-full bg-white" />
            <View className="h-4 w-4 rounded-full bg-primary-400" />
            <View className="h-4 w-4 rounded-full bg-white" />
          </View>

          <Button
            disabled={isLoading}
            onPress={onNextStep}
            size={"icon"}
            className="h-16 w-16 rounded-full md:h-20 md:w-20"
          >
            <ChevronRight className="text-white" />
          </Button>
        </View>
      </Reanimated.ScrollView>
    </KeyboardGestureArea>
  );
};

export default RegisterNamePage;
