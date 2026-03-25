import { useState } from 'react';
import { v4 as uuidv4 } from 'uuid';
import './App.css';
import TodoForm from './components/TodoForm';
import TodoList from './components/TodoList';
import TodosAction from './components/TodoAction';

function App() {

  const [todos, setTodos] = useState([])

  const addTodoHundler = (text) => {
    const newTodo = {
      text: text,
      isComplited: false,
      id: uuidv4(),
    }
     
    setTodos([...todos, newTodo]);
  }

  const deleteTodoHundler = (id) => {
    setTodos(todos.filter((todo) => id !==  todo.id))
  }

  const toggleTodoHundler = (id) => {
    setTodos(todos.map((todo) => {
      return todo.id === id  ? {...todo, isComplited: !todo.isComplited} : {...todo};
      
    }))
  }

  const TodoArrayLength = [...todos].length
 
  const resetTodoHundler = () => {
    setTodos([])
  }

  const DeleteTodoCompltedHundler = () => {
      setTodos( todos.filter((todo)=>  !todo.isComplited ) )
  }

  const complitedTodoCount = todos.filter((todo)=> todo.isComplited).length
 

  return (
    <div className="App">

      <h1>Список дел</h1> 
      <TodoForm addTodo={addTodoHundler} />

       {TodoArrayLength > 0  && <TodosAction CompltedTodo={!!complitedTodoCount} DeleteTodo={DeleteTodoCompltedHundler} resetTodo={resetTodoHundler} />}

      

      <TodoList toggleTodo={toggleTodoHundler} todos={todos} deleteTodo={deleteTodoHundler} /> 


      {!TodoArrayLength && <h3>Список дел пуст</h3>}
      
      { complitedTodoCount > 0 && <h3>{`Завершенние задачи  ${complitedTodoCount} `}</h3> }
    </div>
  );
}

export default App;
