import { RiDeleteBack2Line, RiRefreshLine } from "react-icons/ri";
import Button from "../UI/Button";

const TodosAction = ({resetTodo,DeleteTodo,CompltedTodo}) => {
    return ( 
        <div className="btns">
            <Button onClick={resetTodo} title="remove all"><RiDeleteBack2Line/></Button>
            <Button disabled={!CompltedTodo} onClick={DeleteTodo} title="remove completed"><RiRefreshLine/></Button>
            
        </div>
     );
}
 
export default TodosAction;