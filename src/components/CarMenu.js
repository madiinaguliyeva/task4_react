import React, { useRef, useState } from 'react'
import CarItem from './CarItem';
import './CarMenu.css'

export default function CarMenu() {

    const [cars, setCars] = useState([]);

    const [model, setModel] = useState("");
    const [vendor, setVendor] = useState("");
    const [price, setPrice] = useState("");
    const [imageUrl, setImageUrl] = useState("");

    const [editId, setEditId] = useState(0);

    const next = useRef(1);
    const input = useRef(null);

    const handleModelChange = (e) => {
        setModel(e.target.value);
    }

    const handleVendorChange = (e) => {
        setVendor(e.target.value);
    }

    const handlePriceChange = (e) => {
        setPrice(e.target.value);
    }

    const handleImageUrlChange = (e) => {
        setImageUrl(e.target.value);
    }

    const addCar = () => {
        if (model.trim() !== "") {

            setCars([
                ...cars,
                {
                    id: next.current,
                    model: model,
                    vendor: vendor,
                    price: price,
                    imageUrl: imageUrl
                }
            ]);

            setModel("");
            setVendor("");
            setPrice("");
            setImageUrl("");

            next.current += 1;
            input.current.focus();
        }
    }

    const handleEdit = (car) => {
        setModel(car.model);
        setVendor(car.vendor);
        setPrice(car.price);
        setImageUrl(car.imageUrl);
        setEditId(car.id);
        input.current.focus();
    }

    const updateCar = () => {
        if (editId !== 0) {
            const filteredCars = cars.filter(c => c.id !== editId);

            setCars([
                ...filteredCars,
                {
                    id: editId,
                    model: model,
                    vendor: vendor,
                    price: price,
                    imageUrl: imageUrl
                }
            ]);

            setModel("");
            setVendor("");
            setPrice("");
            setImageUrl("");
            setEditId(0);
        }
    }

    const sortHighToLow = () => {
        const sortedCars = [...cars];
        sortedCars.sort((a, b) => b.price - a.price);
        setCars(sortedCars);
    }

    const sortLowToHigh = () => {
        const sortedCars = [...cars];
        sortedCars.sort((a, b) => a.price - b.price);
        setCars(sortedCars);
    }

    const sortAZ = () => {
        const sortedCars = [...cars];
        sortedCars.sort((a, b) => {
            if (a.model.toLowerCase() > b.model.toLowerCase()) {
                return 1;
            }
            else {
                return -1;
            }
        });
        setCars(sortedCars);
    }

    return (
        <div className="car-container">

            <div className="car-box car-left">
                <h1>All Cars</h1>

                <section>
                    <button className="car-btn" onClick={sortHighToLow}>Higher To Lower</button>
                    <button className="car-btn" onClick={sortLowToHigh}>Lower To Higher</button>
                    <button className="car-btn" onClick={sortAZ}>A-Z</button>
                </section>

                {cars.length === 0 ? (
                    <h3>No cars yet</h3>
                ) : (
                    cars.map((c) => (
                        <CarItem key={c.id} car={c} editCar={handleEdit} />
                    ))
                )}
            </div>

            <div className="car-box car-right">
                <h1>Car Form</h1>

                <section>
                    <input
                        ref={input}
                        className="car-input"
                        placeholder="Model"
                        value={model}
                        onChange={handleModelChange}
                    />
                </section>

                <section>
                    <input
                        className="car-input"
                        placeholder="Vendor"
                        value={vendor}
                        onChange={handleVendorChange}
                    />
                </section>

                <section>
                    <input
                        className="car-input"
                        placeholder="Price"
                        value={price}
                        onChange={handlePriceChange}
                    />
                </section>

                <section>
                    <input
                        className="car-input"
                        placeholder="Image URL"
                        value={imageUrl}
                        onChange={handleImageUrlChange}
                    />
                </section>

                <section>
                    <button className="car-btn" onClick={addCar}>Add</button>
                    <button className="car-btn" onClick={updateCar}>Update</button>
                </section>
            </div>

        </div>
    )
}