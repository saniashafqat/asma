import React from 'react'

const HomePage = () => {
  return (
    <div>
      <img
        src="/home.jpg"
        alt="Sugar Mill Front"
        className="w-mid h-64 object-cover"
      />
      <div className="p-6">
        <h1 className="text-4xl font-bold mb-4">Welcome to SweetHarvest Sugar Mills</h1>
        <p className="text-lg">
          We produce high-quality sugar using advanced technology and sustainable farming. Our mill supports thousands of farmers and feeds millions.
        </p>
      </div>
    </div>
  )
}

export default HomePage
