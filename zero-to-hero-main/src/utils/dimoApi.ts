export async function getUserDevices(): Promise<Array<{ id: string }>> {
  return [{ id: 'demo-device' }];
}

export async function getDeviceData(deviceId: string): Promise<any> {
  return {
    vin: 'DEMO123456789',
    make: 'Demo',
    model: 'Vehicle',
    year: 2024,
    odometer: 12345,
    fuelPercentRemaining: 0.73,
  };
}

export async function getDeviceTrips(deviceId: string): Promise<{ trips: Array<{ averageSpeed: number }> }> {
  return {
    trips: [
      { averageSpeed: 45 },
      { averageSpeed: 62 },
      { averageSpeed: 38 },
    ],
  };
}


