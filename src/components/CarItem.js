import React from 'react'
import './CarItem.css'

export default function CarItem({ car, editCar }) {
    return (
        <div className="car-card">
            <img className="car-img" src={car.imageUrl} alt={car.model} />

            <div className="car-info">
                <h2>{car.model}</h2>
                <h3>{car.vendor}</h3>
                <h3 className="car-price">{car.price} $</h3>

                <button className="car-btn" onClick={() => {
                    editCar(car);
                }}>
                    Edit
                </button>
            </div>
        </div>
    )
}