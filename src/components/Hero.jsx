import React from 'react'
import Card from './Card'

const Hero = () => {
    const List = [
        {
            id: 1,
            title: "Blog Title One",
            date: "December 15, 2024",
            time: "10:30 AM",
            description: "Discover amazing stories, insights, and perspectives from our community. Explore articles that inspire, educate, and entertain.",
            image: "/Image1.jpg"
        },
        {
            id: 2,
            title: "Blog Title Two", 
            date: "December 14, 2024",
            time: "2:15 PM",
            description: "Another fascinating story that will capture your imagination and provide valuable insights for your daily life.",
            image: "/Image2.jpg"
        },
        {
            id: 3,
            title: "Blog Title Three",
            date: "December 13, 2024", 
            time: "9:45 AM",
            description: "Exploring new perspectives and sharing knowledge that helps you grow and learn something new every day.",
            image: "/Image3.jpg"
        }
    ]

    return (
        <section className="w-11/12 mx-auto py-16">
            <div className="w-full">
                <div className="space-y-8">
                    {List.map((item) => (
                        <Card 
                            key={item.id}
                            image={item.image}
                            title={item.title}
                            date={item.date}
                            time={item.time}
                            description={item.description}
                        />
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Hero