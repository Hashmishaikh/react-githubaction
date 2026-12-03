import React from 'react';
import hero from '../assets/hero.png'

const cardlist = [
    { name: "Youndu", role: "jhandu", bio: "This is the Guy" },
    { name: "Youndu", role: "jhandu", bio: "This is the Guy" },
    { name: "Youndu", role: "jhandu", bio: "This is the Guy" },
    { name: "Youndu", role: "jhandu", bio: "This is the Guy" },
    { name: "Youndu", role: "jhandu", bio: "This is the Guy" },
    { name: "Youndu", role: "jhandu", bio: "This is the Guy" },
    { name: "Youndu", role: "jhandu", bio: "This is the Guy" },
    { name: "Youndu", role: "jhandu", bio: "This is the Guy" },
    { name: "Youndu", role: "jhandu", bio: "This is the Guy" },
    { name: "Youndu", role: "jhandu", bio: "This is the Guy" },
    { name: "Youndu", role: "jhandu", bio: "This is the Guy" },
    { name: "Youndu", role: "jhandu", bio: "This is the Guy" },
    { name: "Youndu", role: "jhandu", bio: "This is the Guy" },
]

const Cards = () => {
    return (
        <div className='cards'>
            {cardlist.map(({ name, role, bio }, index) => (<div key={index} className='card'>
                <img className='card-avatar' src={hero} />
                <div className='card-content'>
                    <h2 className="card-name">{name}</h2>
                    <p className="card-role">{role}</p>
                    <p className="card-bio">{bio}</p>
                    <div className='card-action'>
                        <button className="primary">View Work</button>
                        <button className="secondary">Get in Touch</button>
                    </div>
                </div>
            </div>))}
        </div>
    )
}

export default Cards