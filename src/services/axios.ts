import axios from 'axios';

const appAxios = axios.create({
  baseURL: ''
});

export const setJwtToken = (token: string) => {
  appAxios.defaults.headers['Authorization'] = `Bearer ${token}`
}

export default appAxios;