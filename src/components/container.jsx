import { useState } from "react"
import DataInput from "./input"

function Container() {
    const [count, setCount] = useState(0)
    const [theme, setTheme] = useState("light")

    function increaseCount(){
        setCount((prev) => prev + 1)
    }
    function decreaseCount(){
        setCount((prev) => prev ===  0 ? prev = 0 : prev - 1 )
    }
  return (
    <section className='w-full h-[33rem] flex justify-around items-center'>
        <div className="counter bg-indigo-200">
            <h1>count:{count}</h1>
            <div className="btn w-full   flex">
                <button className="bg-indigo-700" onClick={increaseCount}>Increase</button>
                <button className="bg-indigo-700" onClick={decreaseCount}>Decrease</button>
            </div>
        </div>
        <div className="secon-counter bg-indigo-200">
            <DataInput />
        </div>
    </section>
  )
}

export default Container