import React from 'react'

const HomePage = () => {
  return (
    <div>
      <img
        src="/home.jpg"
        alt="Burka House Home"
        className="w-full max-w-md rounded shadow-lg"
      />
      <div className="p-6">
        <h1 className="text-5xl font-bold mb-4">Welcome to Burka House</h1>
        <p className="text-lg">
          Explore premium quality burkas with a blend of tradition and modern design. Elegance, comfort, and modesty—redefined.
        </p>
      </div>
    </div>
  )
}

export default HomePage
