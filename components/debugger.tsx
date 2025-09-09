import { View } from "lucide-react-native";

import { Text } from "react-native";

import mmkvStorage from "@/lib/storage/mmkv-storage";


const KeyValueStorage = ({ keyData }: { keyData: string }) => {
  const value = mmkvStorage.getString(keyData);

  return (
    <View className="border border-muted-foreground rounded-xl p-4">
      <Text>{keyData}</Text>
    </View>
  );
};
