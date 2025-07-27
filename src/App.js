import { useState } from 'react'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center">
      <div className="max-w-md w-full bg-white rounded-lg shadow-md p-6">
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-6">
          React + Tailwind CSS
        </h1>
        
        <div className="flex flex-col items-center">
          <button
            onClick={() => setCount(count + 1)}
            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors mb-4"
          >
            Count is {count}
          </button>
          
          <p className="text-gray-600">
            Edit <code className="bg-gray-200 px-1 rounded">src/App.jsx</code> to get started.
          </p>
        </div>
      </div>
      
      <footer className="mt-8 text-gray-500 text-sm">
        <p>Created with React and Tailwind CSS</p>
      </footer>
    </div>
  )
}

export default App