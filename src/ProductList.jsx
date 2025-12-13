import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addItem } from './CartSlice';
import './ProductList.css'; 

function ProductList() {
    const dispatch = useDispatch();
    const cartItems = useSelector(state => state.cart.items);
    const [addedToCart, setAddedToCart] = useState({});

    const plantsArray = [
        {
            category: "Air Purifying Plants",
            plants: [
                {
                    name: "Snake Plant",
                    image: "https://cdn.pixabay.com/photo/2021/01/22/06/04/snake-plant-5939187_1280.jpg",
                    description: "Produces oxygen at night, improving air quality.",
                    cost: "$15"
                },
                {
                    name: "Spider Plant",
                    image: "https://cdn.pixabay.com/photo/2018/07/11/06/47/chlorophytum-3530413_1280.jpg",
                    description: "Filters formaldehyde and xylene from the air.",
                    cost: "$12"
                },
                {
                    name: "Peace Lily",
                    image: "https://cdn.pixabay.com/photo/2019/06/12/14/14/peace-lilies-4269365_1280.jpg",
                    description: "Removes mold spores and purifies the air.",
                    cost: "$18"
                },
                {
                    name: "Boston Fern",
                    image: "https://cdn.pixabay.com/photo/2020/04/30/19/52/boston-fern-5114414_1280.jpg",
                    description: "Adds humidity and removes indoor air pollutants.",
                    cost: "$20"
                },
                {
                    name: "Rubber Plant",
                    image: "https://cdn.pixabay.com/photo/2020/02/15/11/49/flower-4850729_1280.jpg",
                    description: "Easy to care for and effective at removing toxins.",
                    cost: "$17"
                },
                {
                    name: "Aloe Vera",
                    image: "https://cdn.pixabay.com/photo/2018/04/02/07/42/leaf-3283175_1280.jpg",
                    description: "Healing gel and air purification qualities.",
                    cost: "$14"
                }
            ]
        },
        {
            category: "Aromatic Fragrant Plants",
            plants: [
                {
                    name: "Lavender",
                    image: "https://cdn.pixabay.com/photo/2018/05/29/18/14/flower-3440187_1280.jpg",
                    description: "Calming scent used in aromatherapy.",
                    cost: "$25"
                },
                {
                    name: "Jasmine",
                    image: "https://cdn.pixabay.com/photo/2015/07/04/00/01/jasmine-831034_1280.jpg",
                    description: "Sweet fragrance, perfect for evenings.",
                    cost: "$22"
                },
                {
                    name: "Rosemary",
                    image: "https://cdn.pixabay.com/photo/2019/07/15/18/42/rosemary-4339836_1280.jpg",
                    description: "Invigorating scent, famously used in cooking.",
                    cost: "$16"
                },
                {
                    name: "Mint",
                    image: "https://cdn.pixabay.com/photo/2016/07/12/18/54/mint-1512805_1280.jpg",
                    description: "Refreshing aroma for teas and cooking.",
                    cost: "$10"
                },
                {
                    name: "Lemon Balm",
                    image: "https://cdn.pixabay.com/photo/2018/10/06/17/28/lemon-balm-3728637_1280.jpg",
                    description: "Citrusy scent, relieves stress.",
                    cost: "$13"
                },
                {
                    name: "Hyacinth",
                    image: "https://cdn.pixabay.com/photo/2018/01/21/20/38/hyacinths-3097561_1280.jpg",
                    description: "Beautiful flowers with a strong, sweet scent.",
                    cost: "$28"
                }
            ]
        },
        {
            category: "Insect Repellent Plants",
            plants: [
                {
                    name: "Oregano",
                    image: "https://cdn.pixabay.com/photo/2015/05/30/21/20/oregano-790702_1280.jpg",
                    description: "The oregano plants contain compounds that can keep tiny insects away",
                    cost: "$10"
                },
                {
                    name: "Marigold",
                    image: "https://cdn.pixabay.com/photo/2022/02/22/05/45/marigold-7028063_1280.jpg",
                    description: "Natural mosquito repellent.",
                    cost: "$8"
                },
                {
                    name: "Geraniums",
                    image: "https://cdn.pixabay.com/photo/2012/04/26/11/02/flower-42266_1280.jpg",
                    description: "Repels mosquitoes and other garden pests.",
                    cost: "$20"
                },
                {
                    name: "Basil",
                    image: "https://cdn.pixabay.com/photo/2016/07/24/20/48/basil-1539181_1280.jpg",
                    description: "Repels flies and mosquitoes.",
                    cost: "$9"
                },
                {
                    name: "Lavender (Repellent)",
                    image: "https://cdn.pixabay.com/photo/2023/07/18/18/17/cat-8135451_1280.jpg", 
                    description: "Repels moths, fleas, flies, and mosquitoes.",
                    cost: "$25"
                },
                {
                    name: "Catnip",
                    image: "https://cdn.pixabay.com/photo/2015/07/02/21/55/cat-829681_1280.jpg",
                    description: "Repels mosquitoes better than DEET.",
                    cost: "$15"
                }
            ]
        }
    ];

    const handleAddToCart = (plant) => {
        dispatch(addItem(plant));
        setAddedToCart((prevState) => ({
            ...prevState,
            [plant.name]: true
        }));
    };

    return (
        <div className="product-grid">
            {plantsArray.map((category, index) => (
                <div key={index}>
                    <h1><div>{category.category}</div></h1>
                    <div className="product-list">
                        {category.plants.map((plant, plantIndex) => (
                            <div className="product-card" key={plantIndex}>
                                <img className="product-image" src={plant.image} alt={plant.name} />
                                <div className="product-title">{plant.name}</div>
                                <div className="product-description">{plant.description}</div>
                                <div className="product-cost">{plant.cost}</div>
                                <button
                                    className={`product-button ${addedToCart[plant.name] ? 'added-to-cart' : ''}`}
                                    onClick={() => handleAddToCart(plant)}
                                    disabled={addedToCart[plant.name]}
                                >
                                    {addedToCart[plant.name] ? 'Added to Cart' : 'Add to Cart'}
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            ))}
        </div>
    );
}

export default ProductList;
