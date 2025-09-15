import { router } from "expo-router";
import { ChevronRight } from "lucide-react-native";

import { View } from "react-native";
import { ScrollView } from "react-native-gesture-handler";

import { Button } from "@/components/ui/button";
import { Text } from "@/components/ui/text";
import { ConfirmationSuccessAnimation } from "@/modules/onboarding/components/confirmation-success-animation";
import { useDeviceStore } from "@/store/use-device-store";
import { useRegistrationDeviceStore } from "@/store/use-registration-device-store";

const WelcomePage = () => {
  const { setCompleteRegistration, addNewDevice } =
    useRegistrationDeviceStore();

  const { device } = useDeviceStore();

  const onNextStep = () => {
    addNewDevice(device);
    setCompleteRegistration(true);
    router.push("/");
  };

  return (
    <ScrollView contentContainerClassName="grow bg-primary-100">
      <View className={"flex-1  items-center justify-center mx-2"}>
        <View className="items-center flex-col gap-10 max-w-6xl">
          <ConfirmationSuccessAnimation />
          <Text className="text-3xl  md:text-6xl " fontFamily="Black">
            ¡Configuración Completa!
          </Text>
          <Text className="text-xl md:text-4xl text-center" fontFamily="Light">
            {" "}
            Tu dispositivo ha sido registrado exitosamente. Ya puedes empezar a
            calificar la atención al cliente.
          </Text>
        </View>
      </View>
      <View className="p-4 flex-row items-center justify-between">
        <View className="flex-row justify-center gap-2">
          <View className="w-4 h-4 rounded-full bg-primary-400" />
          <View className="w-4 h-4 rounded-full bg-primary-400" />
          <View className="w-4 h-4 rounded-full bg-primary-400" />
          <View className="w-4 h-4 rounded-full bg-primary-400" />
        </View>

        <Button
          onPress={onNextStep}
          size={"icon"}
          className="rounded-full w-16 h-16 md:w-20 md:h-20"
        >
          <ChevronRight className="text-white" />
        </Button>
      </View>
    </ScrollView>
  );
};

export default WelcomePage;
