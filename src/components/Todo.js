import { RiDeleteBack2Line } from 'react-icons/ri';
import style from './Todo.module.css'
import { FaCheck } from 'react-icons/fa';

const Todo = ({todo,deleteTodo,toggleTodo}) => { 
    return (
        <div className={`${style.todo} ${todo.isComplited ? style.completedTodo : ''}`}  > 
            <div className={style.todoText}>{todo.text}</div> 
            <RiDeleteBack2Line className={style.deleteIcon} onClick={(e) => deleteTodo(todo.id)} />
            <FaCheck className={style.checkIcon} onClick={(e) => toggleTodo(todo.id)}/>
        </div>
     );
}
 
export default Todo;