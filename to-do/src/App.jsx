import { useEffect, useState } from "react";

function App(){

const [todos, setTodo] = useState(()=>{
    const saved=localStorage.getItem('todos');
    return saved ? JSON.parse(saved):[]
});
const [input, setinput]= useState('');

useEffect(()=>{
    localStorage.setItem('todos', JSON.stringify(todos));
})

function addTodo(){
    if(input.trim() ===""){
        alert("please enter your task");
        return;
    }
    const newTodo = {
        id:Date.now(),
        text:input
    };

    setTodo([...todos,newTodo]);
    setinput('');

}

function deletetodo(id){
    setTodo(todos.filter(todo=> todo.id !== id))
}

function handleKeyPress(e){
    if(e.key === "Enter") {
        addTodo();
    }
}
return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 to-indingo-100 p-8">
        <div className="max-w-2xl mx-auto">
            {/* header */}
            <div className="text-center mb-8">
                <h1 className="text-4xl font-blond text-gray-800 mb-2">
                    📝 My Todo List
                </h1>
                <p className="text-gray-600 ">
                    When you make a plan than a god laugh
                </p>
            </div>
            {/* Input section  */}
            <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
                <div className="flex gap-2">
                    <input
                     type="text"
                     value={input}
                     onChange={(e)=> setinput(e.target.value)}
                     onKeyPress={handleKeyPress}
                     placeholder="Enter your task..."
                     className="flex-1 px-4 py-3 broder border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                     />
                     <button 
                     onClick={addTodo}
                     className="px-6 py-3 bg-blue-600 text-white font-semibold 
                     rounded-lg hover:bg-blue-700 transition-colors"
                     >
                        ADD
                     </button>
                </div>
            </div>
            {/* todo count */}
            <div className="text-centre mb-4">
                <p className="text-gray-700 font-medium">
                    {todos.length === 0
                    ?'No todos yet. Add one above!'
                    : `${todos.length ===1 ? 'task' : 'tasks'}`}
                </p>
            </div>
            {/* todo list */}
            <div className="space-y-3">
                {todos.map((todo)=>(
                    <div 
                     key={todo.id}
                    className="px-4 py-2 bg-red-500 text-white rounded-lg hover:shadow-lg transition-shadow"
                    >
                        <span className="text-gray-800 text-lg ">{todo.text}</span>
                        <button
                        onClick={()=> deletetodo(todo.id)}
                        className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors "
                        >
                            Delete
                        </button>
                    </div>
                ))}
            </div>
        </div>
    </div>
)
}

export default App;

