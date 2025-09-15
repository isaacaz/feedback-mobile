import {
  Building2,
  Check,
  ChevronDown,
  ChevronRight,
  Info,
  Loader2,
} from "~/components/icons";
import { toast } from "@backpackapp-io/react-native-toast";
import { Href, router } from "expo-router";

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
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "~/components/ui/tooltip";
import { cn } from "~/lib/utils";
import { Department } from "~/modules/departments/data/schema";
import { useDepartments } from "~/modules/departments/hooks/use-departments";
import { SelectDepartmentAnimation } from "~/modules/onboarding/components/select-department-animation";
import { useRegistrationDeviceStore } from "~/store/use-registration-device-store";

const RegisterDepartmentPage = () => {
  const departmentsQuery = useDepartments({
    where: [
      {
        field: "status",
        operator: "==",
        value: "Activo",
      },
    ],
  });
  const { setDepartment, department } = useRegistrationDeviceStore();

  const departments =
    departmentsQuery.data?.sort((a, b) => a.name.localeCompare(b.name)) ?? [];

  const onChangeDepartment = (department: Department) => {
    setDepartment(department);
  };

  const onNextStep = () => {
    if (!department) return toast.error("Selecciona un departamento");

    router.push("/register-name" as Href);
  };
  const isLoading = departmentsQuery.isLoading || departmentsQuery.isPending;
  const isError = departmentsQuery.isError;

  return (
    <ScrollView contentContainerClassName="grow bg-primary-100">
      <View className={"mx-2 flex-1 items-center justify-center gap-5"}>
        <View className="max-w-6xl flex-col items-center gap-10">
          <SelectDepartmentAnimation />

          <Text
            className="text-center text-3xl md:text-6xl "
            fontFamily="Black"
          >
            Selecciona tu Departamento
          </Text>
          <Text className="ext-xl text-center md:text-4xl" fontFamily="Light">
            Elige el departamento al cual sera instalado el dispositivo
          </Text>
        </View>

        <BottomSheet>
          <BottomSheetOpenTrigger asChild>
            <Button
              variant={"outline"}
              className={cn(
                "w-3/4 flex-row items-center justify-between md:w-1/2"
              )}
              disabled={isLoading || isError}
            >
              {!isError ? (
                <>
                  {!isLoading ? (
                    <Text
                      className={cn([!department && "text-muted-foreground"])}
                    >
                      {!department
                        ? "Selecciona un departamento"
                        : department.name}
                    </Text>
                  ) : (
                    <View className="animate-spin">
                      <Loader2 className="h-4 w-4 text-primary " />
                    </View>
                  )}
                </>
              ) : (
                <Text className="text-error">Hubo un error !!</Text>
              )}

              <ChevronDown className="ml-auto h-4 w-4 text-foreground opacity-50" />
            </Button>
          </BottomSheetOpenTrigger>
          <BottomSheetContent
            snapPoints={departments.length > 5 ? ["60%", "90%"] : undefined}
          >
            <BottomSheetFlatList
              ListHeaderComponent={
                <BottomSheetHeader>
                  <Text className="pb-1 text-center font-bold text-foreground text-xl">
                    Selecciona el departamento
                  </Text>
                </BottomSheetHeader>
              }
              contentContainerClassName={"px-4 "}
              data={departments}
              keyExtractor={(item) => item.id.toString() + Math.random()}
              ItemSeparatorComponent={() => <View className="mb-1" />}
              renderItem={({ item }) => (
                <BottomSheetCloseTrigger asChild>
                  <Button
                    onPress={() => onChangeDepartment(item)}
                    variant={"ghost"}
                    className="flex-row items-center justify-between"
                  >
                    <View className="flex-row items-center gap-4">
                      <Building2
                        size={20}
                        className="text-foreground opacity-50"
                      />

                      <View>
                        <Text
                          className="flex-row items-center "
                          fontFamily="Bold"
                        >
                          {item.name}
                          {Boolean(item.description) && (
                            <Tooltip delayDuration={0}>
                              <TooltipTrigger>
                                <Info
                                  className="ml-2 text-foreground opacity-50"
                                  size={15}
                                />
                              </TooltipTrigger>

                              <TooltipContent>
                                <Text className="native:text-lg">
                                  {item.description}
                                </Text>
                              </TooltipContent>
                            </Tooltip>
                          )}
                        </Text>
                        <Text>{item.head}</Text>
                      </View>
                    </View>

                    <Check
                      size={20}
                      className={cn([
                        "text-gray-200",
                        department?.id === item.id && "text-muted-foreground",
                      ])}
                    />
                  </Button>
                </BottomSheetCloseTrigger>
              )}
            />
          </BottomSheetContent>
        </BottomSheet>
      </View>
      <View className="flex-row items-center justify-between p-4">
        <View className="flex-row justify-center gap-2">
          <View className="h-4 w-4 rounded-full bg-white" />
          <View className="h-4 w-4 rounded-full bg-primary-400" />
          <View className="h-4 w-4 rounded-full bg-white" />
          <View className="h-4 w-4 rounded-full bg-white" />
        </View>

        <Button
          onPress={onNextStep}
          size={"icon"}
          className="h-16 w-16 rounded-full md:h-20 md:w-20"
        >
          <ChevronRight className="text-white" />
        </Button>
      </View>
    </ScrollView>
  );
};

export default RegisterDepartmentPage;
