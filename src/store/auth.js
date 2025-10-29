import { ref } from 'vue';

export const token = ref(localStorage.getItem('ticketapp_session'));

export const login = (userToken) => {
  localStorage.setItem('ticketapp_session', userToken);
  token.value = userToken;
};

export const logout = () => {
  localStorage.removeItem('ticketapp_session');
  token.value = null;
};
