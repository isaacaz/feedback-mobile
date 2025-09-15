import { Slot } from "expo-router";

import { useEffect } from "react";
import { Alert, useWindowDimensions } from "react-native";

import { Dialog, DialogContent, DialogTitle } from "~/components/ui/dialog";
import { Progress } from "~/components/ui/progress";
import useUpdater from "~/hooks/use-updater";
import { useDepartment } from "~/modules/departments/hooks/use-departments";
import {
  useDevice,
  useDeviceRealtime,
} from "~/modules/devices/hooks/use-devices";
import { useUser } from "~/modules/users/hooks/use-users";
import { useDeviceStore } from "~/store/use-device-store";

const Layout = () => {
  const update = useUpdater();

  const { width } = useWindowDimensions();

  const {
    clearDevice,
    setDevice,
    setDepartment,
    setUser,
    device: deviceStorage,
  } = useDeviceStore();
  const { id = null, idUser = null, idDepartment } = deviceStorage;

  const userQuery = useUser(idUser ?? "", {
    enabled: Boolean(idUser),
  });

  const departmentQuery = useDepartment(idDepartment ?? "", {
    enabled: Boolean(idDepartment),
  });

  const deviceQuery = useDevice(id ?? "", {
    enabled: Boolean(id),
  });

  useDeviceRealtime(id ?? "");

  const device = deviceQuery.data;
  const user = userQuery.data;
  const department = departmentQuery.data;

  useEffect(() => {
    if (!device) return;

    if (device.status !== "Eliminado") setDevice(device);
    else if (device.status === "Eliminado") clearDevice();
  }, [device]);

  useEffect(() => {
    if (user) setUser(user);
  }, [user]);

  useEffect(() => {
    if (department) setDepartment(department);
  }, [department]);

  useEffect(() => {
    if (update.updateInfo) {
      Alert.alert(
        "Actualización disponible",
        "Una nueva versión de la aplicación está disponible. ¿Desea instalarla?",
        [
          {
            text: "Cancelar",
            style: "cancel",
          },
          {
            text: "Instalar",
            onPress: update.downloadAndInstall,
          },
        ]
      );
    }
  }, [update.updateInfo]);

  return (
    <>
      {update.downloading && (
        <Dialog open>
          <DialogContent
            style={{
              width: width - 200,
            }}
          >
            <DialogTitle>Actualizando...</DialogTitle>
            <Progress value={update.downloadProgress} className="h-3" />
          </DialogContent>
        </Dialog>
      )}

      <Slot />
    </>
  );
};

export default Layout;
