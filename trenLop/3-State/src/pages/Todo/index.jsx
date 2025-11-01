import Button from "@/components/Button";
import { useState } from "react";

/* 
Lazy initialization — dùng hàm callback. React cho phép bạn truyền một hàm vào useState:
- React chỉ gọi hàm này đúng 1 lần — khi component được mount lần đầu.
- Những lần re-render sau sẽ không chạy lại hàm này nữa.
- useState chỉ lấy giá trị return của hàm làm giá trị khởi tạo ban đầu.

- setState với giá trị không đổi thì sẽ không re-render lại (họ dùng toán tử === so sánh giá trị trước và giá trị được set vào, nếu trả về true thì không re-render lại)
*/


function Todo() {
    const [taskName, setTaskName] = useState("");
    const [tasks, setTasks] = useState(() => {
        /* Return initialValue */
        return JSON.parse(localStorage.getItem("tasks")) ?? [];
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        const newTasks = [
            ...tasks,
            {
                name: taskName,
                isCompleted: false,
            },
        ];
        localStorage.setItem("tasks", JSON.stringify(newTasks));
        setTasks(newTasks);

        setTaskName("");
    };

    return (
        <>
            <h1>Todo</h1>
            <form onSubmit={handleSubmit}>
                <input
                    placeholder="Task..."
                    value={taskName}
                    onChange={(e) => {
                        setTaskName(e.target.value);
                    }}
                />
                <Button>Add</Button>
            </form>

            {tasks.length ? (
                <ul>
                    {tasks.map((task, index) => (
                        <li key={index}>{task.name}</li>
                    ))}
                </ul>
            ) : (
                <p>No data</p>
            )}
        </>
    );
}

export default Todo;
