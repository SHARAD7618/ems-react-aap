import { useState, useEffect } from 'react'
import './App.css'

import EmployeeDashboard from './components/Dashboard/EmployeeDashboard'
import AdminDashboard from './components/Dashboard/AdminDashboard'
import Login from './components/Auth/Login'

import {
  getLocalStorage,
  setLocalStorage
} from './storage/LocalStorage'



function App() {

  // Login user ko store karega
  const [user, setUser] = useState(null)


  // App start hone par localStorage me data save karega
  useEffect(() => {

    // Agar data pehle se nahi hai tabhi save karo
    if (!localStorage.getItem("employees")) {

      setLocalStorage()

    }

  }, [])




  // Login function
  const handleLogin = (email, password) => {



    // localStorage se data liya
    const { employees, admin } = getLocalStorage()



    // Admin check
    const adminUser = admin.find(

      (a) =>

        a.email === email &&
        a.password === password

    )



    // Agar admin mil gaya
    if (adminUser) {

      setUser(adminUser)

      return
    }




    // Employee check
    const employeeUser = employees.find(

      (e) =>

        e.email === email &&
        e.password === password

    )



    // Agar employee mil gaya
    if (employeeUser) {

      setUser(employeeUser)

      return
    }



    // Wrong credentials
    alert("Invalid Credentials")

  }




  return (

    <>

      {/* User login nahi hai toh login page show hoga */}

      {!user &&

        <Login handleLogin={handleLogin} />

      }




      {/* Admin dashboard */}

      {user?.role === "admin" &&

        <AdminDashboard user={user} />

      }




      {/* Employee dashboard */}

      {user?.role === "employee" &&

        <EmployeeDashboard user={user} />

      }

    </>

  )
}

export default App
