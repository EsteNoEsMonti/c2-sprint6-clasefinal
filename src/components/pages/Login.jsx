import React from 'react'
import { useForm } from 'react-hook-form'
import { useAuth } from '../../contexts/AuthContext'
import { Navigate, useNavigate } from 'react-router'
import Swal from 'sweetalert2'

const Login = () => {
  const { register, handleSubmit, formState: { errors } } = useForm()
  const { user, login } = useAuth()
  const navigate = useNavigate()
  console.log(user)

  if (user) return <Navigate to="/list" />

  const onSubmit = async (data) => {
    const response = await login(data.email, data.password)
    if (response) {
      navigate('/list')
    } else {
      console.error('Login failed with data:', data)
      Swal.fire({
        title: "Error",
        text: "Credenciales incorrectas",
        icon: "error",
        confirmButtonText: "ok :("
      });
    }
  }

  return (
    <>
      <div className="max-w-md mx-auto mt-10 bg-white p-6 shadow rounded">
        <h1 className="text-2xl font-bold mb-4">Iniciar sesión</h1>
        <form onSubmit={handleSubmit(onSubmit)} className='space-y-4'>
          <div>
            <label className="block text-sm font-medium text-gray-700">Email</label>
            <input
              type="email"
              {...register('email', { required: 'Email is required' })}
              className={`mt-1 block w-full p-2 border rounded ${errors.email ? 'border-red-500' : 'border-gray-300'}`}
            />
            {errors.email && <p className="text-red-500 text-sm">{errors.email.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Password</label>
            <input
              type="password"
              {...register('password', { required: 'Password is required' })}
              className={`mt-1 block w-full p-2 border rounded ${errors.password ? 'border-red-500' : 'border-gray-300'}`}
            />
            {errors.password && <p className="text-red-500 text-sm">{errors.password.message}</p>}
          </div>

          <button type="submit" className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700">
            Iniciar sesión
          </button>
        </form>
        <p>
          "email": "example@example.com",
          "password": "example123",
          "username": "Example user"
        </p>
        <hr />
        <p>
          "email": "editer@example.com",
          "password": "editer123",
          "username": "Editer user",
          "role": "editor"
        </p>
        <hr />
        <p>
          "email": "admin@example.com",
          "password": "admin123",
          "username": "admin",
          "role": "admin"
        </p>
      </div>
    </>
  )
}

export default Login