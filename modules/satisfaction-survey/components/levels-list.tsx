import { Image } from "expo-image";

import {
  ActivityIndicator,
  Text,
  useWindowDimensions,
  View,
} from "react-native";

import { Button } from "@/components/ui/button";
import { Level } from "@/modules/levels/data/schema";
import { useLevels } from "@/modules/levels/hooks/use-levels";

type Props = {
  onSendSatisfaction: (level: Level) => void;
};

const LevelsList: React.FC<Props> = ({ onSendSatisfaction }) => {
  const levelsQuery = useLevels();

  const { width } = useWindowDimensions();

  if (levelsQuery.isLoading) return <ActivityIndicator size={50} />;
  if (levelsQuery.isError) return <Text>Error...</Text>;

  const levels = levelsQuery.data ?? [];

  const CONTAINER_SIZE = width / levels.length;

  return (
    <>
      <View className="flex-row flex-wrap justify-center ">
        {levels.map((level, i) => (
          <Button
            variant="fullghost"
            key={level.id}
            onPress={() => onSendSatisfaction(level)}
            style={{
              width: CONTAINER_SIZE,
              height: "auto",
            }}
            textClassName=""
          >
            <View className="flex gap-4 ">
              <View>
                <Image
                  source={{ uri: level.resource?.url || "" }}
                  style={{
                    width: CONTAINER_SIZE - 50,
                    height: CONTAINER_SIZE - 50,
                    marginHorizontal: "auto",
                  }}
                  contentFit="cover"
                />
              </View>

              <View>
                <Text className="text-center text-white">{level.name} </Text>
              </View>
            </View>
          </Button>
        ))}
      </View>
    </>
  );
};

export default LevelsList;
