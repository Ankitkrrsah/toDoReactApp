export function Header(props){
    const {todos} = props ; 
    const totalTasks = todos.length ;
    const oneTaskOrNot = totalTasks==1 ? 'task' : 'tasks' ; 
    return (
        <header className="text-gradient">
            You have {totalTasks} {oneTaskOrNot} to complete 
        </header>
    )
}