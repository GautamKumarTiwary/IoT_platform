import axios from 'axios';

const API_URL = "http://localhost:8000/devices/";

export const getDevices = () => axios.get(API_URL);
export const addDevice = (device) => axios.post(API_URL, device);
export const deleteDevice = (id) => axios.delete(`${API_URL}${id}`);
