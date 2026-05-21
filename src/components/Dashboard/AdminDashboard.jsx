import React, { useState } from "react";
import Navbar from "../Navbar/Navbar";
// localStorage se data nikalne aur task add karne ka function
import { addTaskToEmployee } from "../../storage/LocalStorage";

const AdminDashboard = ({ user }) => {
console.log(user)
  // Form data store karne ke liye states

  const [taskTitle, setTaskTitle] = useState("");
  const [assignTo, setAssignTo] = useState("");
  const [employeeEmail, setEmployeeEmail] = useState("");
  const [date, setDate] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");


  // Form submit hone par ye function chalega

  const handleSubmit = (e) => {

    // Page reload rokta hai
    e.preventDefault();

    // 1️⃣ VALIDATION: Sab fields fill ho gaye ya nahi check karo
    if (
      !taskTitle ||
      !assignTo ||
      !employeeEmail ||
      !date ||
      !category ||
      !description
    ) {
      alert("Please fill all fields!");
      return;
    }

    // 2️⃣ TASK OBJECT: Naya task object banao
    const newTask = {
      taskTitle,
      assignTo,
      employeeEmail,
      date,
      category,
      description
    };

    // 3️⃣ DATABASE UPDATE: localStorage me employee ke tasks me add karo
    const isAdded = addTaskToEmployee(employeeEmail, newTask);

    // 4️⃣ SUCCESS CHECK: Agar task add ho gaya
    if (isAdded) {
      alert("✅ Task successfully assigned to employee!");

      // 5️⃣ FORM RESET: Sab fields ko empty karo
      setTaskTitle("");
      setAssignTo("");
      setEmployeeEmail("");
      setDate("");
      setCategory("");
      setDescription("");
    } else {
      // 6️⃣ ERROR: Agar employee nahi mila
      alert(
        "❌ Employee not found! Please check the email address."
      );
    }

  };



  return (

    <div className="min-h-screen bg-gray-900 text-white">

      {/* Navbar */}
      <Navbar user={user} />



      <div className="p-10">

        {/* Task create section */}

        <div className="bg-gray-800 p-6 rounded-xl shadow-lg">

          <h2 className="text-xl font-semibold mb-6 text-emerald-400">
            Create New Task
          </h2>



          <form
            onSubmit={handleSubmit}
            className="grid grid-cols-2 gap-6"
          >


            {/* Task title */}

            <div>

              <p className="mb-2">Task Title</p>

              <input
                type="text"
                placeholder="Enter Task Title"
                value={taskTitle}
                onChange={(e) => setTaskTitle(e.target.value)}
                className="w-full p-2 rounded bg-gray-700 outline-none"
              />

            </div>



            {/* Employee name */}

            <div>

              <p className="mb-2">Employee Name</p>

              <input
                type="text"
                placeholder="Enter Employee Name"
                value={assignTo}
                onChange={(e) => setAssignTo(e.target.value)}
                className="w-full p-2 rounded bg-gray-700 outline-none"
              />

            </div>



            {/* Employee email */}

            <div>

              <p className="mb-2">Employee Email</p>

              <input
                type="email"
                placeholder="Enter Employee Email"
                value={employeeEmail}
                onChange={(e) => setEmployeeEmail(e.target.value)}
                className="w-full p-2 rounded bg-gray-700 outline-none"
              />

            </div>



            {/* Task date */}

            <div>

              <p className="mb-2">Date</p>

              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full p-2 rounded bg-gray-700 outline-none"
              />

            </div>



            {/* Category */}

            <div>

              <p className="mb-2">Category</p>

              <input
                type="text"
                placeholder="Design / Dev / Testing"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full p-2 rounded bg-gray-700 outline-none"
              />

            </div>



            {/* Description */}

            <div className="col-span-2">

              <p className="mb-2">Description</p>

              <textarea
                rows="4"
                placeholder="Enter task description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full p-2 rounded bg-gray-700 outline-none"
              ></textarea>

            </div>



            {/* Submit button */}

            <button
              type="submit"
              className="col-span-2 bg-emerald-500 hover:bg-emerald-600 py-2 rounded font-semibold"
            >
              Create Task
            </button>

          </form>

        </div>



        {/* Employee cards */}

        <div className="mt-10 grid grid-cols-3 gap-6">

          <div className="bg-gray-800 p-5 rounded-xl">

            <h3 className="text-lg font-semibold">
              Rahul
            </h3>

            <p className="text-gray-400">
              Active Tasks : 2
            </p>

          </div>



          <div className="bg-gray-800 p-5 rounded-xl">

            <h3 className="text-lg font-semibold">
              Amit
            </h3>

            <p className="text-gray-400">
              Active Tasks : 1
            </p>

          </div>



          <div className="bg-gray-800 p-5 rounded-xl">

            <h3 className="text-lg font-semibold">
              Priya
            </h3>

            <p className="text-gray-400">
              Active Tasks : 3
            </p>

          </div>

        </div>

      </div>

    </div>

  );

};

export default AdminDashboard;