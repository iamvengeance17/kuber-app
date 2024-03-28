import axios from 'axios';
import config from './config'
import AsyncStorage from '@react-native-async-storage/async-storage';

const instance = axios.create({
    baseURL: config.BASE_URL,
    timeout: 30000,
    headers: {
    }
});

// export const testToken="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOjQ0MCwiZW1wbG95ZWVJZCI6IjE0IiwidGVuYW50SWQiOjE1MiwiZmlyc3ROYW1lIjoiTmlybWFsIiwiaWF0IjoxNzA4OTQ2ODEwLCJleHAiOjE3MDg5NDY4OTZ9.MMsn4qK8P4WEAWehKycxa4G_QHnnG5C7tBEFR1Sh8KA"

instance.interceptors.request.use(
    async (config: any) => {
        config.headers.authorization = `Bearer ${await AsyncStorage.getItem('AuthToken')}`;
        // config.headers.authorization = `Bearer ${testToken}`;
        // config.headers['Content-Type'] = 'multipart/form-data';
        return config;
    }
    , (error) =>
        errorHandler(error)
);

instance.interceptors.response.use(
    (response) => {
        const responseData = JSON.stringify(responseHandler(response.data));
        Promise.resolve(responseData)
        return responseData;
    },
    async (error) => {
        return Promise.reject(errorHandler(error));
    }
);

const errorHandler = (error: string) => {
    return error;
};

const responseHandler = (response: any) => {
    return response;
}

export function httpGet(url: string) {
    return instance.get(url);
}

export function httpPost(url: string, payload: any) {
    return instance.post(url, payload);
}

export function httpPut(url: string, payload: any) {
    return instance.put(url, payload);
}

export function httpDelete(url: string) {
    return instance.delete(url);
} 
