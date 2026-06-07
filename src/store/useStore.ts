import { create } from "zustand";

export interface User {
  fullName: string;
  email: string;
}

interface UserStore {
  user: User | null;
  isLoggedIn: boolean;
  login: (userData: User) => void;
  logout: () => void;
}
const useUserStore = create<UserStore>((set) => ({
  user: null,
  isLoggedIn: false,

  login: (userData: User) =>
    set({
      user: userData,
      isLoggedIn: true,
    }),
  logout: () =>
    set({
      user: null,
      isLoggedIn: false,
    }),
}));

export default useUserStore;
