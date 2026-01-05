import React from 'react';

export const AuthContext = React.createContext({
  user: null as null | { token: string; username: string },
  setUser: (user: null | { token: string; username: string }) => {},
});
