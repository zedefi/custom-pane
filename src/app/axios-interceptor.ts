import axios from 'axios';

const PROXY_BASE_URL = 'https://qrkutilityservice.happysmoke-8d02a41d.centralindia.azurecontainerapps.io/proxy?url=';

const proxyClient = axios.create({
  timeout: 15000,
});

proxyClient.interceptors.request.use(
  (config) => {
    if (config.url && !config.url.startsWith(PROXY_BASE_URL)) {
      config.url = `${PROXY_BASE_URL}${encodeURIComponent(config.url)}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export default proxyClient;