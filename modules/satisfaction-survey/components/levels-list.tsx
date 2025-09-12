import { Level } from "@/modules/levels/data/schema";
import { useLevels } from "@/modules/levels/hooks/use-levels";
import { ActivityIndicator, Text, useWindowDimensions, View } from "react-native";

type Props = {
  onSendSatisfaction: (level: Level) => void;
};

const LevelsList: React.FC<Props> = ({ onSendSatisfaction }) => {
  const levelsQuery = useLevels();

  const { width } = useWindowDimensions();

  //const [orientation, setOrientation] = useState<ScreenOrientation.Orientation | null>(null)

  /*useEffect(() => {
    ScreenOrientation.getOrientationAsync().then((orientation) => {
      setOrientation(orientation)
    })
  }, [])*/

  /*ScreenOrientation.addOrientationChangeListener((newOrientation) => {

    setOrientation(newOrientation.orientationInfo.orientation);

  });*/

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
                  // className="w-40 h-40 object-contain"
                  //PlaceholderContent={<Skeleton className="w-40 h-40 rounded-full" />}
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
