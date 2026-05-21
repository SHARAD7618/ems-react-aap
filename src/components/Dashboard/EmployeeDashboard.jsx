import Navbar from "../Navbar/Navbar"
import TaskList from "../Task/TaskList"

const EmployeeDashboard = ({ user }) => {

  return (

    <div className="p-10 bg-black min-h-screen text-white">

      {/* Navbar ko logged in user bhej rahe hain */}
      <Navbar user={user} />



      {/* =====================================================
         TASK SECTION
         ===================================================== */}

      <div className="mt-10">

        {/* 
           🔥 IMPORTANT FLOW

           App.jsx
              ↓
           EmployeeDashboard
              ↓
           TaskList

           Logged in employee ka pura data
           "user" ke andar aa raha hai.

           Example:

           {
             employeeName: "Rahul",
             email: "rahul@gmail.com",

             tasks: [
               {},
               {},
               {}
             ]
           }

           Ab TaskList ko ye user bhejna zaroori hai.
           
           Agar user pass nahi karenge:

           <TaskList />

           toh TaskList ke andar user undefined ho jayega.

           Fir:

           user.tasks.map()

           error dega ya cards show nahi honge.
        */}

        <TaskList user={user} />

      </div>

    </div>

  )

}

export default EmployeeDashboard