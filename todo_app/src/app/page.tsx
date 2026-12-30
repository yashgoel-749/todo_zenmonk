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
          <h1 >Todo App</h1>
            <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Enter your Title"
            />
            <input
                type="text"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Enter your Description"
            />
            <button onClick={handleSubmit} >Submit</button>
            {submitted}
            <table className="mt-10 border-collapse border">
              <thead>
                <tr>
                  <th >Title</th>
                  <th >Description</th>
                  <th >Status</th>
                  <th >Actions</th>
                </tr>
              </thead>
              <tbody>
                {todos.map((todo)=>(
                  <tr key={todo.id}>
                    <td >{todo.title}</td>
                    <td >{todo.description}</td>
                    <td >
                      <input
                        type="checkbox"
                        checked={todo.completed}
                        onChange={() => toggleStatus(todo.id)}
                      />
                    </td>
                    <td>
                      <button onClick={() => startedit(todo)}>Update</button>
                      <button onClick={() => deleteTodo(todo.id)} disabled={todo.completed} >Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
        </div>
    );
}

