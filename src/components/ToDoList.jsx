import { ToDoCard } from "./ToDoCard.jsx";

export function ToDoList(props){
	// ensure todos is an array even if props.todos is undefined
	const { todos = [] , selectedTab} = props;
    const tab = selectedTab ; 
    const filteredTodos = tab==='All' ? todos :
    tab==='Completed' ? todos.filter(val => val.complete) : 
    todos.filter(val => !val.complete) ; 
	return (
		<div>
			{
				filteredTodos.map((todo , todoIndex)=>{
					return (
						<ToDoCard 
							key={todoIndex} 
							todo = {todo}
                            todoIndex = {todoIndex}
                            {...props} 
						/>
					)
				})
			}
		</div>
	)
}