import React from 'react'

const AboutPage = () => {
  return (
    <div>
      <img
        src="/about.jpg"
        alt="About Burka House"
        className="w-mid h-64 object-cover"
      />
      <div className="p-6">
        <h1 className="text-5xl font-bold mb-4">About Burka House</h1>
        <p className="mb-3">
          Burka House is a leading brand committed to promoting modest fashion through high-quality abayas, burkas, and hijabs.
        </p>
        <p>
          Our designs are rooted in tradition yet tailored for the modern woman—comfortable, stylish, and elegant.
        </p>
      </div>
    </div>
  )
}

export default AboutPage
