import { User2 } from "lucide-react-native";
import { View, ViewProps } from "react-native";

import { Text } from "@/components/ui/text";
import { cn } from "@/lib/utils";
import { useDeviceStore } from "@/store/use-device-store";

type ActiveUserInfoProps = ViewProps;

const ActiveUserInfo: React.FC<ActiveUserInfoProps> = ({
  className,
  ...rest
}) => {
  const {
    device: { user, name },
  } = useDeviceStore();

  if (!user) return null;

  return (
    <View className={cn(["flex-row items-center gap-1", className])} {...rest}>
      <User2 className="text-white" size={10} />
      <Text className="text-white text-xs">
        {user.name} {name}
      </Text>
    </View>
  );
};

export default ActiveUserInfo;
