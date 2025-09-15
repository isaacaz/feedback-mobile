import { Href, Link } from "expo-router";
import { ChevronRight } from "~/components/icons";

import { View } from "react-native";
import { ScrollView } from "react-native-gesture-handler";

import { Button } from "~/components/ui/button";
import { Text } from "~/components/ui/text";
import { OnboardingAnimation } from "~/modules/onboarding/components/onboarding-animation";

const GetStartedPage = () => {
  return (
    <ScrollView contentContainerClassName="grow bg-primary-100">
      <View className={"flex-1 items-center justify-center"}>
        <View className="max-w-6xl flex-col items-center gap-10">
          <OnboardingAnimation />

          <Text
            className="text-center text-3xl md:text-6xl "
            fontFamily="Black"
          >
            ¡Bienvenido a FeedBack!
          </Text>
          <Text className="text-center text-xl md:text-4xl" fontFamily="Light">
            Vamos a configurar tu dispositivo para que puedas empezar a
            calificar la atención al cliente.
          </Text>
        </View>
      </View>
      <View className="flex-row items-center justify-between p-4">
        <View className="flex-row justify-center gap-2">
          <View className="h-4 w-4 rounded-full bg-primary-400" />
          <View className="h-4 w-4 rounded-full bg-white" />
          <View className="h-4 w-4 rounded-full bg-white" />
          <View className="h-4 w-4 rounded-full bg-white" />
        </View>

        <Link href={"/register-department" as Href} asChild>
          <Button
            size={"icon"}
            className="h-16 w-16 rounded-full md:h-20 md:w-20"
          >
            <ChevronRight className="text-white" />
          </Button>
        </Link>
      </View>
    </ScrollView>
  );
};

export default GetStartedPage;
