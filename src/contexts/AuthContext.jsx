import { createContext, useContext, useEffect, useState } from 'react';
import api, { loginUser } from '../api/superheroApi';
import { jwtDecode } from 'jwt-decode';
import { roleMap } from '../utils/roleMap';
import { set } from 'react-hook-form';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)

  useEffect(() => {
    const token = localStorage.getItem('token')
    const savedUser = localStorage.getItem('user')
    if (token && savedUser) {
      setUser(JSON.parse(savedUser))
      api.defaults.headers.common['Authorization'] = `Bearer ${token}`
    } else {
      setUser(null)
      console.log('No token found, user is not authenticated')
    }
  }, [])
  

  // login function
  const login = async (email, password) => {
    try {
      const res = await loginUser({ email, password });

      const { token, user: rawUser } = res.data
      const decoded = jwtDecode(token) // decode token

      const roleData = roleMap[decoded.role] || { name: 'guest', permissions: [] }

      const userWithRole = {
        ...rawUser,
        role: roleData.name,
        permissions: roleData.permissions
      }

      // setUser(decoded) // old
      setUser(userWithRole) // set user with role and permissions

      localStorage.setItem('token', token) // save token in localStorage
      localStorage.setItem('user', JSON.stringify(userWithRole)) // save user in localStorage

      api.defaults.headers.common['Authorization'] = `Bearer ${token}` // set token in axios headers

      return { token, user: userWithRole }
    } catch (error) {
      console.error("Login error:", error)
      return null
    }
  }

  // logout function
  const logout = () => {
    setUser(null)
    localStorage.removeItem('token')
    delete api.defaults.headers.common['Authorization']
  }

  // register function: igual que un post create -> pero guardando el token

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext);