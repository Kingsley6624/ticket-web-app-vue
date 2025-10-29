import { reactive, readonly, provide, inject } from 'vue';
import { useRouter } from 'vue-router';

const authSymbol = Symbol('auth');

export function provideAuth() {
  const router = useRouter();
  const state = reactive({
    token: localStorage.getItem('ticketapp_session') || null,
  });

  const signup = (email, password) => {
    const users = JSON.parse(localStorage.getItem('ticketapp_users') || '[]');
    if (users.find(u => u.email === email)) return { success: false, message: 'Email exists' };
    users.push({ email, password });
    localStorage.setItem('ticketapp_users', JSON.stringify(users));
    return { success: true };
  };

  const login = (email, password) => {
    const users = JSON.parse(localStorage.getItem('ticketapp_users') || '[]');
    const user = users.find(u => u.email === email && u.password === password);
    if (!user) return { success: false, message: 'Invalid email or password' };

    const userToken = 'mock-token-' + Date.now();
    localStorage.setItem('ticketapp_session', userToken);
    state.token = userToken;
    return { success: true };
  };

  const logout = () => {
    localStorage.removeItem('ticketapp_session');
    state.token = null;
    router.push('/auth/login');
  };

  provide(authSymbol, {
    token: readonly(state.token),
    login,
    logout,
    signup,
  });
}

export function useAuth() {
  const auth = inject(authSymbol);
  if (!auth) throw new Error('useAuth must be used within a provideAuth context');
  return auth;
}
