const PROXY_CONFIG = {
  '/api/**': {
    target: 'http://localhost:8080',
    secure: false,
    changeOrigin: true,
  },
};

export default PROXY_CONFIG;