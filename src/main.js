import { createApp } from 'vue';
import App from './App.vue';
import router from './router';

import Toast, { POSITION } from 'vue-toastification';
import 'vue-toastification/dist/index.css';

import './assets/tailwind.css';

const app = createApp(App);

app.use(router);

// Add toast plugin
app.use(Toast, {
  position: POSITION.TOP_RIGHT,
  timeout: 3000,
  closeOnClick: true,
  pauseOnFocusLoss: true,
  pauseOnHover: true,
});

app.mount('#app');
