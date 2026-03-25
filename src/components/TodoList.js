import Todo from "./Todo";

const TodoList = ({todos,deleteTodo,toggleTodo}) => {
    return (  
        todos.map((todo) => (
              <Todo key={todo.id} todo={todo} deleteTodo={deleteTodo} toggleTodo={toggleTodo} />
        )) 
     );
}
 
export default TodoList;