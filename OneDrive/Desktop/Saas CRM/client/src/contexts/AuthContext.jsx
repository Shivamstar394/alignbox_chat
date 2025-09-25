import React, { createContext, useState, useEffect } from 'react';
import api from '../services/api';


export const AuthContext = createContext();
export default function AuthProvider({ children }){
const [user, setUser] = useState(null);
const [token, setToken] = useState(null);


useEffect(()=>{
// optionally load stored token
},[]);


async function login(creds){
const res = await api.post('/auth/login', creds);
setToken(res.data.accessToken);
setUser(res.data.user);
return res;
}


async function logout(){
setToken(null); setUser(null);
await api.post('/auth/logout');
}


return <AuthContext.Provider value={{ user, token, login, logout }}>{children}</AuthContext.Provider>
}