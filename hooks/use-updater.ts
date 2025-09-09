import * as Application from "expo-application";
import * as FileSystem from "expo-file-system";
import * as IntentLauncher from "expo-intent-launcher";

import { useEffect, useState } from "react";
import { Alert } from "react-native";

const UPDATE_URL = process.env.EXPO_PUBLIC_UPDATE_SERVER_URL;

type ResponseUpdate = {
  version: string;
  url: string;
  pub_date: string;
  notes: string;
};

const useUpdater = () => {
  const [updateInfo, setUpdateInfo] = useState<ResponseUpdate | null>(null);
  const [downloading, setDownloading] = useState(false);
  const [successDownload, setSuccessDownload] = useState(false);
  const [downloadProgress, setDownloadProgress] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  const checkForUpdate = async () => {
    setIsLoading(true);
    try {
      if (!UPDATE_URL) {
        throw new Error("Update URL not found");
      }

      const currentVersion = Application.nativeApplicationVersion;
      if (!currentVersion) {
        throw new Error("Current version not found");
      }

      const fetchUrl = UPDATE_URL.replace("{current_version}", currentVersion);
      const response = await fetch(fetchUrl);

      if (response.status !== 200) return null;

      const data = await response.json();

      setUpdateInfo(data);
    } catch (error) {
      return null;
    } finally {
      setIsLoading(false);
    }
  };

  const downloadCallback = (
    downloadProgress: FileSystem.DownloadProgressData
  ) => {
    const progress =
      downloadProgress.totalBytesWritten /
      downloadProgress.totalBytesExpectedToWrite;
    setDownloadProgress(progress * 100);
  };

  const downloadAndInstall = async () => {
    if (!updateInfo) return;

    const localUrl = `${FileSystem.documentDirectory}update.apk`;
    setDownloading(true);

    try {
      const downloadResumable = FileSystem.createDownloadResumable(
        updateInfo.url,
        localUrl,
        {},
        downloadCallback
      );

      const result = await downloadResumable.downloadAsync();
      if (!result) throw new Error("Download failed");

      const contentUrl = await FileSystem.getContentUriAsync(result?.uri);
      setSuccessDownload(true);

      await IntentLauncher.startActivityAsync(
        "android.intent.action.INSTALL_PACKAGE",
        {
          data: contentUrl,
          flags: 1,
        }
      );
    } catch (error) {
      Alert.alert("Error", `Error during installing APK: ${error}`);
    } finally {
      setDownloading(false);
      setDownloadProgress(0);
    }
  };

  useEffect(() => {
    checkForUpdate();
  });

  return {
    updateInfo,
    downloading,
    downloadProgress,
    checkForUpdate,
    downloadAndInstall,
    isLoading,
  };
};

export default useUpdater;