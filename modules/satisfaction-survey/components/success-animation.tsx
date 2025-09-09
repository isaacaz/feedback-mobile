import LottieView, { type LottieViewProps } from "lottie-react-native";

type Props = Omit<LottieViewProps, "animationData" | "source"> & {
  className?: string;
};

export const SuccessAnimation: React.FC<Props> = ({ style, ...rest }) => {
  return (
    <LottieView
      autoPlay
      loop={false}
      style={[{ width: 500, height: 500 }, style]}
      source={require("~/assets/animations/success2.json")}
      {...rest}
    />
  );
};
