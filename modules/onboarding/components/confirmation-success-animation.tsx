import LottieView, { LottieViewProps } from "lottie-react-native";

type Props = Omit<LottieViewProps, "animationData" | "source"> & {
  className?: string;
};

export const ConfirmationSuccessAnimation: React.FC<Props> = ({
  style,
  ...rest
}) => {
  return (
    <LottieView
      autoPlay
      style={[{ width: 300, height: 300 }, style]}
      loop={false}
      source={require("~/assets/animations/success.json")}
      {...rest}
    />
  );
};
