import { useState } from "react";
import { Text, View } from "react-native";

import LevelsList from "../components/levels-list";
import { SuccessAnimation } from "../components/success-animation";
import { sleep } from "~/lib/sleep";

const SatisfactionSurveyPage = () => {
  const [showSuccess, setShowSuccess] = useState(false);

  const onSendSatisfaction = async () => {
    setShowSuccess(true);
    await sleep(12000);
    setShowSuccess(false);
  };

  return (
    <View className="flex-1 justify-center items-center">
      {!showSuccess ? (
        <>
          <Text className="text-3xl font-bold mb-5 text-white">
            ¡Califica tu experiencia!
          </Text>
          <LevelsList onSendSatisfaction={onSendSatisfaction} />
        </>
      ) : (
        <>
          <SuccessAnimation />
          <Text className="text-3xl font-bold mb-5 text-white">
            ¡Gracias por tu opinión!
          </Text>
          <Text className="text-lg text-white text-center">
            Tu opinión es muy importante para nosotros y nos ayuda a mejorar
            constantemente nuestros servicios.
          </Text>
        </>
      )}
    </View>
  );
};

export default SatisfactionSurveyPage;
