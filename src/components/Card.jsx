import React from 'react'

const Card = ({ image, title, date, time, description }) => {
  return (
    <article className="bg-white rounded-sm shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-all duration-300">
        <div className="flex flex-col lg:flex-row">
            {/* Image Section */}
            <div className="lg:w-1/3 h-64 lg:h-auto">
                <img 
                    src={image} 
                    alt={title} 
                    className="w-full h-full object-cover"
                />
            </div>
            
            {/* Content Section */}
            <div className="lg:w-2/3 p-2 flex flex-col justify-center">
                <div className="mb-4">
                    <h2 className="text-2xl font-bold text-gray-900 mb-3 hover:text-blue-600 transition-colors">
                        {title}
                    </h2>
                    <div className="flex items-center text-sm text-gray-500 mb-4">
                        <span className="mr-4">
                             {date}
                        </span>
                        <span>
                             {time}
                        </span>
                    </div>
                </div>
                
                <p className="text-gray-600 leading-relaxed mb-6">
                    {description}
                </p>
                
                <div className="flex items-center justify-between">
                    <button className="bg-blue-600 text-white px-4 py-2 rounded-sm hover:bg-blue-700 transition-colors duration-300 font-medium">
                        Read Full Article
                    </button>
                    <span className="text-sm text-gray-400">
                        • 5 min read
                    </span>
                </div>
            </div>
        </div>
    </article>
  )
}

export default Card