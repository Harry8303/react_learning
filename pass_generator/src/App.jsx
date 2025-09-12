import { useState, useCallback, useEffect, useRef } from 'react'

function App() {
  const [length, setLength] = useState(12)
  const [numberAllowed, setNumberAllowed] = useState(true)
  const [charAllowed, setCharAllowed] = useState(true)
  const [password, setPassword] = useState("")
  const [copied, setCopied] = useState(false)   // ✅ copied state

  const passwordRef = useRef(null)

  const passwordGenerator = useCallback(() => {
    let pass = ""
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
    if (numberAllowed) str += "0123456789"
    if (charAllowed) str += "!@#$%^&*-_+=[]{}~`"

    for (let i = 1; i <= length; i++) {
      let char = Math.floor(Math.random() * str.length + 1)
      pass += str.charAt(char)
    }

    setPassword(pass)
  }, [length, numberAllowed, charAllowed])

  const copyPasswordToClipboard = useCallback(() => {
    passwordRef.current?.select()
    passwordRef.current?.setSelectionRange(0, 999)
    window.navigator.clipboard.writeText(password)
    setCopied(true)   // ✅ show copied text
    setTimeout(() => setCopied(false), 2000) // hide after 2s
  }, [password])

  useEffect(() => {
    passwordGenerator()
  }, [length, numberAllowed, charAllowed, passwordGenerator])

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 p-6 relative">
      <div className="w-full max-w-lg shadow-lg rounded-2xl px-6 py-6 bg-gray-700 border border-gray-600">
        
        {/* Title */}
        <h1 className="text-3xl font-bold text-center text-orange-400 mb-6">
          🔑 Password Generator
        </h1>

        {/* Password Box */}
        <div className="flex shadow-md rounded-lg overflow-hidden mb-6 bg-gray-800 border border-gray-600">
          <input
            type="text"
            value={password}
            className="outline-none w-full py-2 px-4 text-lg text-gray-100 bg-transparent"
            placeholder="Password"
            readOnly
            ref={passwordRef}
          />
          <button
            onClick={copyPasswordToClipboard}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 transition-colors duration-200"
          >
            Copy
          </button>
        </div>

        {/* Copied Text ✅ */}
        {copied && (
          <p className="text-green-400 text-sm mb-4 text-center animate-pulse">
            ✅ Password copied to clipboard!
          </p>
        )}

        {/* Controls */}
        <div className="space-y-4">
          {/* Length Slider */}
          <div className="flex items-center justify-between">
            <label className="text-gray-300 font-medium">Length: {length}</label>
            <input 
              type="range"
              min={6}
              max={32}
              value={length}
              className="cursor-pointer w-2/3 accent-orange-400"
              onChange={(e) => setLength(e.target.value)}
            />
          </div>

          {/* Number Checkbox */}
          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={numberAllowed}
              id="numberInput"
              className="w-4 h-4 accent-orange-500"
              onChange={() => setNumberAllowed(prev => !prev)}
            />
            <label htmlFor="numberInput" className="text-gray-300">Include Numbers</label>
          </div>

          {/* Characters Checkbox */}
          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={charAllowed}
              id="characterInput"
              className="w-4 h-4 accent-orange-500"
              onChange={() => setCharAllowed(prev => !prev)}
            />
            <label htmlFor="characterInput" className="text-gray-300">Include Special Characters</label>
          </div>
        </div>

        {/* Generate Button */}
        <button
          onClick={passwordGenerator}
          className="mt-6 w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold py-2 rounded-lg shadow transition-colors duration-200"
        >
          Generate New Password
        </button>
      </div>
    </div>
  )
}

export default App
