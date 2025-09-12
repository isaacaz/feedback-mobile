import LottieView, { LottieViewProps } from "lottie-react-native";

type Props = Omit<LottieViewProps, "animationData" | "source"> & {
  className?: string;
};

export const DeviceNameAnimation: React.FC<Props> = ({ style, ...rest }) => {
  return (
    <LottieView
      autoPlay
      style={[{ width: 300, height: 300 }, style]}
      source={require("~/assets/animations/Untitled_file (1).json")}
    />
  );
};
