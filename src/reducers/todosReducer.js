import { v4 as uuidv4 } from "uuid";

export default function todosReducer(currentTodos, action) {
    switch (action.type) {
        case "added": {
            const newTodo = {
                id: uuidv4(),
                title: action.payload.newTitle,
                details: "",
                completed: false,
            };
            const updatedTodos = [...currentTodos, newTodo];
            localStorage.setItem("todos", JSON.stringify(updatedTodos));
            return updatedTodos;
        }
        case "deleted" : {
            const updatedTodos = currentTodos.filter(t => {return t.id !== action.payload.id});
            localStorage.setItem('todos', JSON.stringify(updatedTodos));
            return updatedTodos;
        }
        case "updated" : {
            const updatedTodos = currentTodos.map(t => {
                if (t.id === action.payload.id) {
                    return { ...t, title: action.payload.newTitle, details: action.payload.newDetails };
                }
                return t;
            })
            localStorage.setItem('todos', JSON.stringify(updatedTodos));
            return updatedTodos;
        }
        case "getTodos" : {
            const storageTodos = localStorage.getItem('todos') ?? "";
            if (storageTodos) {
                return JSON.parse(storageTodos);
            }
            return [];
        }
        case "toggled" : {
            const updatedTodos = currentTodos.map(t => {
                if (t.id === action.payload.id) {
                    return { ...t, completed: !t.completed };
                }
                return t;
            });
            localStorage.setItem('todos', JSON.stringify(updatedTodos));
            return (updatedTodos);
        }
        default : {
            throw Error("UnKnown action: " + action.type);
        }
    }
}
