import { useEffect, useRef, useState } from "react";
import "./App.css";

function App() {

  const [password, setPasword] = useState("")
  const [length, setLength] = useState(14)
  const [addNumber, setAddNumber] = useState(false)
  const [addSymbol, setAddSymbol] = useState(false)

  const [btnText, setBtnText] = useState('Copy')



  function genPas() {
    let str = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
    if(addNumber){
      str+="0123456789"
    }
    if(addSymbol){
      str+="!@#$%^&*()><?+*-/"
    }
    let newPass = "";
    for (let i = 0; i < length; i++) {
      let index = Math.floor(Math.random() * str.length);
      newPass += str[index];
    }
    console.log(newPass)
    setBtnText('Copy')
    setPasword(newPass)
  }

  useEffect(genPas, [length, addNumber, addSymbol])

  const inputRef =useRef(null)

  function copyPass(){
    // window.navigator.clipboard.writeText(password)
    window.navigator.clipboard.writeText(inputRef.current.value)
    inputRef.current.select()
    setBtnText("Copied")
    console.log(inputRef.current)
  }
return (
  <>
    <div className="min-h-screen w-full flex flex-col justify-center items-center bg-gray-800 px-4">
      
      {/* Heading */}
      <h1 className="mb-10 text-2xl sm:text-3xl md:text-4xl text-white text-center">
        Password Generator
      </h1>

      {/* Card */}
      <div className="py-10 w-full max-w-3xl flex flex-col justify-center items-center bg-gray-700 rounded-md px-4 sm:px-8">

        {/* Input + Copy */}
        <div className="flex flex-col justify-center items-center relative w-full">
          <input
            className="h-12 sm:h-14 w-full my-6 outline-none px-4 bg-gray-100 rounded-md text-orange-500 text-lg sm:text-xl md:text-2xl font-semibold"
            type="text"
            value={password}
            ref={inputRef}
            readOnly
          />

          <button
            className="bg-orange-400 hover:bg-orange-500 text-black active:text-white font-medium rounded-md cursor-pointer px-5 py-2 sm:px-6 sm:py-3 text-sm sm:text-lg absolute right-2 top-1/2 -translate-y-1/2"
            onClick={copyPass}
          >
            {btnText}
          </button>
        </div>

        {/* Controls */}
        <div className="my-6 w-full flex flex-col md:flex-row gap-6 md:gap-0 justify-between items-center">

          {/* Range */}
          <div className="flex items-center gap-3 w-full md:w-auto justify-center">
            <input
              className="w-full md:w-64"
              id="range"
              type="range"
              min={8}
              max={20}
              onChange={(e) => setLength(e.target.value)}
              value={length}
            />
            <label className="text-lg sm:text-xl text-orange-600">
              {length}
            </label>
          </div>

          {/* Number */}
          <div className="flex items-center">
            <input
              id="num"
              className="mx-2 h-5 w-5"
              type="checkbox"
              onChange={(e) => setAddNumber(e.target.checked)}
            />
            <label className="text-lg sm:text-xl text-orange-600" htmlFor="num">
              Number
            </label>
          </div>

          {/* Symbol */}
          <div className="flex items-center">
            <input
              id="symbol"
              className="mx-2 h-5 w-5"
              type="checkbox"
              onChange={(e) => setAddSymbol(e.target.checked)}
            />
            <label className="text-lg sm:text-xl text-orange-600" htmlFor="symbol">
              Symbol
            </label>
          </div>

        </div>
      </div>
    </div>
  </>
);
}

export default App;
