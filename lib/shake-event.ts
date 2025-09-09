import { Accelerometer } from "expo-sensors";

const THRESHOLD = 150;

export class ShakeEvent {
  static addListener(handler: any) {
    let last_x: any;
    let last_y: any;
    let last_z: any;
    let lastUpdate = 0;

    Accelerometer.addListener((accelerometerData) => {
      const { x, y, z } = accelerometerData;
      const currTime = Date.now();
      if (currTime - lastUpdate > 100) {
        const diffTime = currTime - lastUpdate;
        lastUpdate = currTime;
        const speed =
          (Math.abs(x + y + z - last_x - last_y - last_z) / diffTime) * 10000;
        if (speed > THRESHOLD) {
          handler();
        }
        last_x = x;
        last_y = y;
        last_z = z;
      }
    });
  }

  static removeListener() {
    Accelerometer.removeAllListeners();
  }
}
