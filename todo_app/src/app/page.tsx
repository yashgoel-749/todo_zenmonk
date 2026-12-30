"use client";
import { useState } from 'react';

interface Todo {
  id: number;
  title: string;
  description: string;
  completed: boolean;
}

export default function Home() {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [todos, setTodos] = useState<Todo[]>([]);
  const [editId, setEditId] = useState<number | null>(null);

  const handleSubmit = () => {
    if(editId!=null){
      setTodos(
        todos.map((todo)=>
          todo.id==editId ? {...todo,title,description} :todo
        )
      );
    setEditId(null);
    }
    else{
    const newtodo : Todo ={
      id:Date.now(),
      title:title,
      description:description,
      completed:false,
    }
    setTodos([...todos, newtodo]); 
  }
    setTitle('');
    setDescription('');
    setSubmitted(true);
  };

  const toggleStatus = (id: number) => {
  setTodos(
    todos.map((todo) =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    )
  );
  };

  const deleteTodo = (id: number) => {
  setTodos(todos.filter((todo) => todo.id !== id));
}; 

const startedit = (todo :Todo)=>{
  setEditId(todo.id);
  setTitle(todo.title);
  setDescription(todo.description);
};

  return (
        <div>
          <h1 className="text-2xl font-bold mb-4 text-center">Todo App</h1>
            <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Enter your Title"
                className="mr-5 border-collapse border"
            />
            <input
                type="text"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Enter your Description"
                className="mr-5 border-collapse border"
            />
            <button onClick={handleSubmit} className="border-collapse border">Submit</button>
            {submitted}
            <table className="mt-10 border-collapse border">
              <thead>
                <tr>
                  <th className="border p-5">Title</th>
                  <th className="border p-2">Description</th>
                  <th className="border p-2">Status</th>
                  <th className="border p-2">Actions</th>
                </tr>
              </thead>
              <tbody>
                {todos.map((todo)=>(
                  <tr key={todo.id}>
                    <td className="border p-2">{todo.title}</td>
                    <td className="border p-2">{todo.description}</td>
                    <td className="border p-2">
                      <input
                        type="checkbox"
                        checked={todo.completed}
                        onChange={() => toggleStatus(todo.id)}
                      />
                    </td>
                    <td className="border p-2">
                      <button onClick={() => startedit(todo)} className="mr-3 border p-3">Update</button>
                      <button onClick={() => deleteTodo(todo.id)} disabled={todo.completed} className={todo.completed?"bg-red-400 border p-3":"border p-3"}>Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
        </div>
    );
}

