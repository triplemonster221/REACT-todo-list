import { useState } from "react";
import style from './TodoForm.module.css'
import Button from "../UI/Button";

const TodoForm = ({addTodo}) => {

   const [text, setText] = useState('')

    const submitFormTodo = (e) => { 
        e.preventDefault() 
        addTodo(text)
        setText('')
    }

    return (  
        <form action="#" onSubmit={submitFormTodo}>
            <input type="text" value={text} onChange={(e)=> setText(e.target.value)} placeholder="Введите данные"/>
            <Button type="submit" title="submit">submit</Button>
            
        </form>

     );


}
 
export default TodoForm;