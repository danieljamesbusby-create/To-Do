import "./style.css";
import { formatDistance, isToday, subDays, format } from "../node_modules/date-fns";

const ToDo = (() => {

    const ToDoContainer = [];

    const getToDos = () => ToDoContainer;

    function createToDo(title,body,dueDate,importance) {

    const item = {
        title,
        body,
        dueDate, 
        importance, 
        id: crypto.randomUUID(),
        dateEntered: format(new Date(), "yyyy-MM-dd'T'HH:mm:ss.SSS")};
    
        ToDoContainer.push(item);

        return item;
    
    
    };

    const removeToDo = (id) => {
        const index = ToDoContainer.findIndex(item => item.id === id);

        if (index !== -1) {
      
          ToDoContainer.splice(index, 1);
      
        }
    };

    const completeToDo = () => {};

    const editToDo = () => {};

    const createProject = (title, importance) => {};

    const removeProject = () => {};


    return {ToDoContainer,
        getToDos,
        createToDo,
    removeToDo};
        
    
})();


const gym = 

    ToDo.createToDo(

        "Gym",

        "Book new gym membership",

        "2026-06-13",

        "high"

    );


 const home =   ToDo.createToDo(

        "Home",

        "Tidy up bathroom",

        "2027-03-11",

        "low"

    );


    

    console.log(ToDo.getToDos());

    ToDo.removeToDo(gym.id);
    
    console.log(ToDo.getToDos());

