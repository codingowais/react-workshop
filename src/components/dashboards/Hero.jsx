import React from 'react';
import { useState } from 'react';

const tasks = [
    {id: 1, title: 'Task 1'},
    {id: 2, title: 'Task 2'},       
    {id: 3, title: 'Task 3'}

]
const Hero = ({title}) => {
  const [count, setCount] = useState(0);

  return (
    <div className="hero">
        <ul>
            {tasks.map((task) => (
                <li key={task.id}>{task.title}</li>
            ))}
        </ul>   
      <h1>{title}</h1>
      <h1>Count: {count}</h1>
      <button onClick={() => setCount(count + 1000)}>Increment</button>
    </div>
  );
};

export default Hero;