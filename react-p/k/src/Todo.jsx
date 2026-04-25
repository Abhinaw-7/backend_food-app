import React, { useState } from 'react' // 1. Import useState

const Todo = () => {
    // 2. Correct the setter function name: settodos -> setTodos
    // 3. Initialize the array state correctly: ([]) -> useState([])
    const [todos, setTodos] = useState([]) 
    
    // 4. Initialize the string state correctly: ("") -> useState("")
    const [text, setText] = useState("") 
    
    // 5. Correct the setter function name for text: settext -> setText 
    //    (used inside the input's onChange)
    
    function addTodo(e){ // Casing convention: addTodo
        e.preventDefault()
        if(!text.trim()) return;
        
        // 6. Use the correct setter name: setTodos
        setTodos(prev => [...prev, { id: Date.now(), text }]);
        
        // 7. Use the correct setter name for text: setText
        setText("") 
    }
    
    return (
        <div>
            <h1>Todo App</h1>
            <form onSubmit={addTodo}>
                {/* 8. Use the correct setter name in onChange: setText */}
                <input value={text} onChange={e => setText(e.target.value)} placeholder='addTodo' />
                <button type='submit'>Add</button>
            </form>
            <ul>
                {todos.map(t => <li key={t.id}>{t.text}</li>)} {/* 9. Added key prop */}
            </ul>
        </div>
    )
}

export default Todo