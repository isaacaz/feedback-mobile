import { toast } from "@backpackapp-io/react-native-toast";
import { Href, Link, router } from "expo-router";

import { View } from "react-native";
import { ScrollView } from "react-native-gesture-handler";

import {
  BottomSheet,
  BottomSheetCloseTrigger,
  BottomSheetContent,
  BottomSheetFlatList,
  BottomSheetHeader,
  BottomSheetOpenTrigger,
} from "~/components/ui/bottom-sheet.native";
import { Button } from "~/components/ui/button";
import { Text } from "~/components/ui/text";
import { cn } from "~/lib/utils";
import { Device } from "~/modules/devices/data/schema";
import { useDeviceStore } from "~/store/use-device-store";
import { useRegistrationDeviceStore } from "~/store/use-registration-device-store";
import { Check, ChevronDown, Plus, Smartphone } from "~/components/icons";

const DevicesPage = () => {
  const { registeredDevices } = useRegistrationDeviceStore();

  const { device, setDevice } = useDeviceStore();

  const onNextStep = () => {
    toast.error("Selecciona o crea un perfil");
  };

  const onSelectDevice = (device: Device) => {
    setDevice(device);
    router.push("/");
  };

  return (
    <ScrollView contentContainerClassName="grow bg-primary-100">
      <View className={"flex-1  items-center justify-center mx-2 space-y-4"}>
        <View className="items-center flex-col gap-10 max-w-6xl">
          <Text className="text-3xl  md:text-6xl " fontFamily="Black">
            Seleccionar Perfil
          </Text>
          <Text className="text-xl md:text-4xl text-center" fontFamily="Light">
            Selecciona un dispositivo registrado previamente o crea uno nuevo
            para continuar
          </Text>
        </View>

        <BottomSheet>
          <BottomSheetOpenTrigger asChild>
            <Button
              variant={"outline"}
              className={cn(
                "w-3/4 md:w-1/2 flex-row items-center justify-between mt-5"
              )}
            >
              <Text className={cn([!device?.id && "text-muted-foreground"])}>
                {!device?.id ? "Selecciona un perfil" : device.name}
              </Text>

              <ChevronDown className="ml-auto h-4 w-4 opacity-50 text-foreground" />
            </Button>
          </BottomSheetOpenTrigger>
          <BottomSheetContent>
            <BottomSheetFlatList
              ListHeaderComponent={
                <BottomSheetHeader>
                  <Text className="text-foreground text-xl font-bold text-center pb-1">
                    Selecciona perfil
                  </Text>
                </BottomSheetHeader>
              }
              contentContainerClassName={"px-4 "}
              data={registeredDevices}
              ItemSeparatorComponent={() => <View className="mb-1" />}
              renderItem={({ item }) => (
                <BottomSheetCloseTrigger asChild>
                  <Button
                    onPress={() => onSelectDevice(item)}
                    variant={"ghost"}
                    className="flex-row justify-between items-center"
                  >
                    <View className="flex-row items-center gap-4">
                      <Smartphone
                        size={20}
                        className="text-foreground  opacity-50"
                      />

                      <View>
                        <Text
                          className="flex-row items-center "
                          fontFamily="Bold"
                        >
                          {item.name}
                        </Text>
                      </View>
                    </View>

                    <Check
                      size={20}
                      className={cn([
                        "text-gray-200",
                        device?.id === item.id && "text-muted-foreground",
                      ])}
                    />
                  </Button>
                </BottomSheetCloseTrigger>
              )}
            />
          </BottomSheetContent>
        </BottomSheet>

        <Link href={"/register-department" as Href} asChild>
          <Button
            className={cn(
              "w-3/4 md:w-1/2 flex-row items-center justify-between mt-5"
            )}
          >
            <Text>Crear nuevo perfil</Text>

            <Plus className="ml-auto h-4 w-4  text-white" />
          </Button>
        </Link>
      </View>

      <View className="p-4 flex-row items-center justify-between">
        <View className="flex-row justify-center gap-2">
          <View className="w-4 h-4 rounded-full bg-primary-400" />
          <View className="w-4 h-4 rounded-full bg-primary-400" />
          <View className="w-4 h-4 rounded-full bg-primary-400" />
        </View>

        <Button
          onPress={onNextStep}
          size={"icon"}
          className="rounded-full w-16 h-16 md:w-20 md:h-20"
        >
          <Text>{">"}</Text>
        </Button>
      </View>
    </ScrollView>
  );
};

export default DevicesPage;
