import { useState } from 'react';
const CounterApp = () => {
    const [count, setCount] = useState(0);
    
    function increment () {
        setCount(count + 1);
    }

    function decrement () {
        if (count > 0) {
            setCount(count - 1);
        }
    }

    function reset () {
        if (count > 0) {
            setCount(0);
        }
    }

    function incby5 () {
        setCount (count + 5);
    }

    function decby5 () {
        if (count >= 5) {
            setCount (count - 5);
        } else {
            setCount(0);
        }
    }

    return (
        <div className='app-wrapper'>
        <div className='phone'>

            <h1 className="title">Counter App</h1>
        <h2 className='count'>Count: {count}</h2>

        <p className='message'>
            {count % 2 === 0 ? "Count is even" : "Count is odd"}
        </p>

        <div className='circle-btns'>
        <button className='plus' onClick={increment}>+</button>
        <button className='minus' onClick={decrement}>-</button>
        </div>

        <div className='circle-btns'>
        <button className='minus' onClick={decby5}>-5</button>
        <button className='plus' onClick={incby5}>+5</button>
        </div>
        
        <button className='reset' onClick={reset}>Reset</button>
        </div>
        </div>
    );
};

export default CounterApp;