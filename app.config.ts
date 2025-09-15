import type { ConfigContext, ExpoConfig } from "@expo/config";

export default ({ config }: ConfigContext): ExpoConfig => {
  const versionCode = 36;

  return {
    ...config,
    name: "FeedBack",
    slug: "feedback",
    version: "1.3.6",
    orientation: "default",
    icon: "./assets/images/feedback-icon.png",
    scheme: "feedback",
    userInterfaceStyle: "dark",
    splash: {
      image: "./assets/images/feedback-splash.png",
      resizeMode: "contain",
      backgroundColor: "#ffffff",
    },
    assetBundlePatterns: ["**/*"],
    ios: {
      supportsTablet: true,
      bundleIdentifier: "com.feedback.upds.app",
      requireFullScreen: true,
      buildNumber: versionCode.toString(),
    },
    android: {
      adaptiveIcon: {
        foregroundImage: "./assets/images/feedback-adaptive-icon.png",
        backgroundColor: "#ffffff",
      },
      package: "com.feedback.upds.app",
      versionCode,
      permissions: [
        "READ_EXTERNAL_STORAGE",
        "WRITE_EXTERNAL_STORAGE",
        "REQUEST_INSTALL_PACKAGES",
      ],
    },
    web: {
      bundler: "metro",
      output: "single",
      favicon: "./assets/images/feedback-favicon.png",
    },
    plugins: [
      "expo-router",
      [
        "expo-build-properties",
        {
          android: {
            useLegacyPackaging: true,
          },
        },
      ],
      [
        "expo-font",
        {
          fonts: [
            "./assets/fonts/Gotham/Gotham-Black.otf",
            "./assets/fonts/Gotham/Gotham-Bold.otf",
            "./assets/fonts/Gotham/Gotham-Book.otf",
            "./assets/fonts/Gotham/Gotham-Light.otf",
            "./assets/fonts/Gotham/Gotham-Medium.otf",
            "./assets/fonts/Gotham/Gotham-Thin.otf",
          ],
        },
      ],
      [
        "expo-screen-orientation",
        {
          initialOrientation: "DEFAULT",
        },
      ],
    ],
    experiments: {
      typedRoutes: true,
    },
    extra: {
      eas: {
        projectId: "50641049-2ada-4d8a-9417-38f7ac6512c8",
      },
    },
  };
};
