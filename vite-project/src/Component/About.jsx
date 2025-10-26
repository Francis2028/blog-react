import React from 'react'
import '../App.css';

const About = () => {
    const datas = [
        {
            id: 1,
            title: "Mastering React in 30 Days",
            author: "Kehinde Oyedepo",
            date: "October 16, 2025",
            excerpt: "React can seem overwhelming, but breaking it down into daily challenges makes it easier...",
            image: "https://plus.unsplash.com/premium_photo-1689701711439-e54f039f8d97?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fG5ld3N8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=600"
        },
        {
            id: 2,
            title: "Why Clean Code Matters",
            author: "Ada Lovelace",
            date: "October 12, 2025",
            excerpt: "Clean code isn’t just about beauty — it’s about collaboration, scalability, and future-proofing...",
            image: "https://images.unsplash.com/photo-1572949645841-094f3a9c4c94?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fG5ld3N8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=600"
        },
        {
            id: 3,
            title: "Frontend vs Backend: Which Path is Right for You?",
            author: "John Doe",
            date: "October 10, 2025",
            excerpt: "Every developer faces this question early on — should I focus on frontend or backend?",
            image: "https://images.unsplash.com/photo-1604595704321-f24afaa2fa6e?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzB8fG5ld3N8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=600"
        },
        {
            id: 4,
            title: "Understanding APIs for Beginners",
            author: "Grace Hopper",
            date: "October 8, 2025",
            excerpt: "APIs are the backbone of modern software — but what do they actually do?",
            image: "https://images.unsplash.com/photo-1485115905815-74a5c9fda2f5?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzR8fG5ld3N8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=600"
        }]

    return (
        <>
            <section>
                <div className='blog-container'>
                    {
                        datas.map((data) => (
                            <div className='blog-card' key={data.id}>
                                <img src={data.image} alt={data.title} className='blog-image' />
                                <div className='blog-content'>
                                        <h3 className='blog-tite'>{data.title}</h3>
                                    <div className='blog-badge'>
                                        <p className='blog-author'>{data.author}</p>
                                        <p className='blog-date'>{data.date}</p>
                                        <p className='blog-excerpt'>{data.excerpt}</p>
                                </div>
                                </div>
                            </div>
                        ))
                    }

                </div>
            </section>
        </>
    )
}

export default About