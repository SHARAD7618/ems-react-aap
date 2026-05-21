import TaskCard from "./TaskCard";


// 🔥 Ye component employee ke saare tasks show karega
const TaskList = ({ user }) => {

  return (

    // 🔥 Saare cards ko row me show karega
    <div className="w-full mt-10 flex gap-5 flex-wrap">

      {/* 🔥 user.tasks array ke saare tasks par loop chalega */}
      {user.tasks.map((task, index) => {

        return (

          // 🔥 Har task ke liye ek alag card banega
          <TaskCard

            // 🔥 React ko unique value chahiye hoti hai
            key={index}

            // 🔥 Current task ka data TaskCard ko bhej rahe hain
            task={task}

          />

        );

      })}

    </div>

  );

};

export default TaskList;