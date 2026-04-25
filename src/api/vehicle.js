import api from './client';

export const vehicleApi = {
  searchVehicles: async (query) => {
    // GET /vehicle/vehicle-device/search/?search=KL
    const response = await api.get('/vehicle/vehicle-device/search/', {
      params: { search: query }
    });
    console.log(response.data);
    return response.data;
  },


  getVehicleDetails: async (vehicleId) => {
    // GET /vehicle/vehicle_detailed_details/?vehid=...
    const response = await api.get('/vehicle/vehicle_detailed_details/', {
      params: { vehid: vehicleId }
    });
    console.log(response.data);
    return response.data;
  },

  getVehicleLocation: async (imei) => {
    // GET /vehicle/locate_vehicle/?imei=...
    const response = await api.get('/vehicle/locate_vehicle/', {
      params: { imei }
    });
    console.log(response.data);
    return response.data;
  },

  getVehicleReminders: async (vehicleId) => {
    // POST /vehicle/vehicle-reminders/
    const response = await api.post('/vehicle/vehicle-reminders/', {
      vehicle_id: vehicleId
    });
    console.log(response.data);
    return response.data;
  }
};
