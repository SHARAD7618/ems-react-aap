// YE COMPONENT: Ek ek task ko card ke form me show karta hai
// Props: task object jo title, description, category, date etc contain karta hai

const TaskCard = ({ task }) => {

  return (

    <div className="w-[300px] h-[200px] bg-gray-800 text-white p-5 rounded-xl">

      <div className="flex justify-between items-center">

        {/* Priority badge (hardcoded as High) */}
        <h3 className="bg-red-500 px-3 py-1 rounded text-sm">
          High
        </h3>

        {/* Task date from props */}
        <p className="text-sm">
          {task.date || "No Date"}
        </p>

      </div>

      {/* Task category */}
      <h1 className="mt-5 text-xl font-semibold">
        {task.category}
      </h1>

      {/* Task title */}
      <h2 className="mt-5 text-xl font-semibold">
        {task.taskTitle}
      </h2>

      {/* Task description */}
      <p className="text-sm mt-2">
        {task.description}
      </p>

    </div>

  )

}

export default TaskCard