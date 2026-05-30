import { useState, useCallback, useEffect, useRef } from 'react'

function App() {
    const [length, setLength] = useState(8);
    const [numberAllowed, setNumberAllowed] = useState(false );
    const [charAllowed, setCharAllowed] = useState(false);
    const [password, setPassword] = useState("");
    // using useRef hook
    const passwordRef = useRef(null)
    const passwordGenerator = useCallback(() => {
        let pass= ""
        let str= "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
        if (numberAllowed) str += "0123456789"
        if (charAllowed) str += "!@#$%^&*()_+~`|}{[]:;?><,./-="
        for(let i= 1; i<= length; i++) {
            let char = Math.floor(Math.random() * str.length + 1)
            pass += str.charAt(char)
        }
        setPassword(pass)
    }, [length, numberAllowed, charAllowed, setPassword])
    const copyPasswordToClipboard= useCallback(() => {
        window.navigator.clipboard.writeText(password).then(() => {
            console.log("Password copied to clipboard")
            passwordRef.current.select()
            // passwordRef.current.setSelectionRange(0, 101)
        })
    }, [password])
    useEffect(()=> {
        passwordGenerator()
    }, [length, numberAllowed, charAllowed, passwordGenerator])
    return (
        <>
            <div className="min-h-screen flex items-center justify-center">
                <div className="w-full max-w-md mx-auto shadow-md rounded-xl bg-gray-900 text-orange-500 px-6 my-8 py-4">
                    <h1 className="bg-linear-65 from-sky-500 to-indigo-500 text-transparent
                    bg-clip-text text-center mb-4 p-4 text-4xl">Password Generator</h1>
                    <div className="flex shadow rounded-full overflow-visible mb-4 bg-white">
                        <input
                            type="text"
                            value={password}
                            className="outline-none w-full py-2 px-3 placeholder-gray-400"
                            readOnly
                            placeholder="Password"
                            ref = {passwordRef}
                        />
                        <button onClick={copyPasswordToClipboard}
                        className="font-bold text-lg outline-none bg-sky-400 hover:bg-sky-600 hover:scale-130 transition-transform
                        text-white rounded-full px-3 py-0.5 shrink-0 cursor-pointer"
                    >Copy</button>
                </div>
                <div className="flex text-sm gap-x-2">
                        <div className=" flex items-center gap-x-1">
                            <input
                                type="range"
                                min={8}
                                max={100}
                                value={length}
                                className="cursor-pointer"
                                onChange={(e) => setLength(Number(e.target.value))}
                            />
                            <label>Length : {length}</label>
                        </div>
                        <div className="flex items-center gap-x-1">
                            <input
                                type="checkbox"
                                defaultChecked={numberAllowed}
                                onChange={() => {
                                    setNumberAllowed((prev) => !prev)
                                }}
                            />
                            <label htmlFor="numberInput" className={"px-2"}>Numbers</label>
                        </div>
                        <div className="flex items-center gap-x-1">
                            <input
                                type="checkbox"
                                defaultChecked={charAllowed}
                                id="characterInput"
                                onChange={() => {
                                    setCharAllowed((prev) => !prev )
                                }}
                            />
                            <label htmlFor="characterInput" className="px-2">Characters</label>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default App
