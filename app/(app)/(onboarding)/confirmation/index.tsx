import { View } from "react-native";
import { ScrollView } from "react-native-gesture-handler";

import { Text } from "~/components/ui/text";
import { ConfirmationPendingAnimation } from "~/modules/onboarding/components/confirmation-pending-animation";

const ConfirmationPage = () => {
  return (
    <ScrollView contentContainerClassName="grow bg-primary-100">
      <View className={"flex-1  items-center justify-center mx-2"}>
        <View className="items-center flex-col gap-10 max-w-6xl">
          <ConfirmationPendingAnimation />
          <Text className="text-3xl md:text-6xl " fontFamily="Black">
            Esperando Confirmación
          </Text>
          <Text className="text-xl md:text-4xl text-center" fontFamily="Light">
            Tu dispositivo está pendiente de aprobación por el administrador.
            Por favor, espera un momento mientras verificamos tu registro.
          </Text>
        </View>
      </View>

      <View className="p-4 flex-row items-center justify-between">
        <View className="flex-row justify-center gap-2">
          <View className="w-4 h-4 rounded-full bg-white" />
          <View className="w-4 h-4 rounded-full bg-white" />
          <View className="w-4 h-4 rounded-full bg-white" />
          <View className="w-4 h-4 rounded-full bg-primary-400" />
        </View>
      </View>
    </ScrollView>
  );
};

export default ConfirmationPage;
