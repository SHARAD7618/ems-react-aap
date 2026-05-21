/* =========================================================
   EMPLOYEES DATA
   ========================================================= */

const employees = [

  {
    id: 1,

    employeeName: "Rahul Sharma",

    email: "rahul.sharma@example.com",

    password: "123",

    role: "employee",

    tasks: [
      {
        taskTitle: "Create Login Page",
        description: "Build login page using React",
        category: "Frontend",
        status: "Active"
      },
      {
        taskTitle: "Fix Navbar Bug",
        description: "Navbar not responsive on mobile",
        category: "Frontend",
        status: "Pending"
      },
      {
        taskTitle: "API Integration",
        description: "Connect login with backend API",
        category: "Backend",
        status: "Completed"
      }
    ]

  },

  {
    id: 2,

    employeeName: "Aman Verma",

    email: "aman.verma@example.com",

    password: "123",

    role: "employee",

    tasks: [
      {
        taskTitle: "Design Dashboard UI",
        description: "Create admin dashboard layout",
        category: "UI/UX",
        status: "Active"
      },
      {
        taskTitle: "Fix CSS Issues",
        description: "Resolve spacing and alignment bugs",
        category: "Frontend",
        status: "Pending"
      },
      {
        taskTitle: "Create Task Card",
        description: "Build reusable task card component",
        category: "React",
        status: "Active"
      }
    ]

  },

  {
    id: 3,

    employeeName: "Priya Singh",

    email: "priya.singh@example.com",

    password: "123",

    role: "employee",

    tasks: [
      {
        taskTitle: "Write Documentation",
        description: "Document EMS project flow",
        category: "Docs",
        status: "Active"
      },
      {
        taskTitle: "Test Login Flow",
        description: "Test all login scenarios",
        category: "Testing",
        status: "Pending"
      },
      {
        taskTitle: "Improve UI",
        description: "Enhance dashboard look and feel",
        category: "UI/UX",
        status: "Active"
      }
    ]

  }

];

/* =========================================================
   ADMIN DATA
   ========================================================= */

const admin = [

  {
    id: 100,

    adminName: "Sharad Admin",

    email: "admin@ems.com",

    password: "admin123",

    role: "admin"
  }

];

/* =========================================================
   LOCAL STORAGE ME DATA SAVE KARNA
   ========================================================= */

export const setLocalStorage = () => {

  localStorage.setItem(
    "employees",
    JSON.stringify(employees)
  );

  localStorage.setItem(
    "admin",
    JSON.stringify(admin)
  );

};

/* =========================================================
   LOCAL STORAGE SE DATA NIKALNA
   ========================================================= */

export const getLocalStorage = () => {

  const employees = JSON.parse(
    localStorage.getItem("employees")
  );

  const admin = JSON.parse(
    localStorage.getItem("admin")
  );

  return { employees, admin };

};

/* =========================================================
   EMPLOYEE KO NAY TASK ADD KARNA
   
   YE FUNCTION:
   1. Employee email se employee dhundh ta hai
   2. Naya task object banata hai
   3. Employee ke tasks array me add karta hai
   4. Updated employees ko localStorage me save karta hai
   ========================================================= */

export const addTaskToEmployee = (employeeEmail, taskData) => {

  // localStorage se current employees data nikalo
  const employees = JSON.parse(
    localStorage.getItem("employees")
  );

  // Employee find karo email se match karke
  const employee = employees.find(
    (emp) => emp.email === employeeEmail
  );

  // Agar employee mil gaya
  if (employee) {
    // Naya task object banao default status ke saath
    const newTask = {
      taskTitle: taskData.taskTitle,
      description: taskData.description,
      category: taskData.category,
      status: "Active", // Naya task hamesha Active hota hai
      date: taskData.date
    };

    // Naya task employee ke tasks array me add karo
    employee.tasks.push(newTask);

    // Updated employees ko localStorage me save karo
    localStorage.setItem(
      "employees",
      JSON.stringify(employees)
    );

    return true; // Success
  }

  return false; // Employee nahi mila

};