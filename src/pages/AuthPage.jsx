import React, { useState } from 'react'
import LoginForm from '../components/loginForm'
import RegisterForm from '../components/registerForm'

const AuthPage = () => {

  const [login, setLogin] = useState(true)

  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center p-4 sm:p-6">
      {login ? <LoginForm state={setLogin} /> : <RegisterForm state={setLogin} />}
    </div>
  )
}

export default AuthPage
