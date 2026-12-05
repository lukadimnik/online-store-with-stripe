import axios from 'axios';
import { useEffect, useState } from "react";
import { Routes, Route, useParams, Link } from "react-router-dom";
import ProductDetailInfo from './ProductDetailInfo';
import ProductDetailNutrition from './ProductDetailNutrition';
import ProductDetailStorage from './ProductDetailStorage';

interface Product {
    id: number;
    name: string;
    description: string;
    price: number;
    image: string;
    nutrition: {
        calories: number;
        fat: number;
        carbs: number;
        protein: number;
    };
    storage: {
        shelfLife: number;
        storageTemp: number;
    };
}

const ProductDetails = () => {
    const params = useParams();
    const [product, setProduct] = useState<Partial<Product>>({});

    console.log(params)

    useEffect(() => {
        axios.get<Product>(`https://react-tutorial-demo.firebaseio.com/products/${params.id}.json`)
            .then(res => setProduct(res.data))
            .catch(err => console.log(err))
    }, []);

    return <div className="product-details-layout">
        <div>
            <h2>{product.name}</h2>
            <img src={product.image} width="125" height="125" className="product-details-image" alt="product name here"
            />
        </div>
        <div>
            <div className="tabs">
                <ul>
                    <li>
                        <Link to={`${match.url}`} activeClassName="tab-active">Details</Link>
                    </li>
                    <li>
                        <Link to={`${match.url}/nutrition`} activeClassName="tab-active">Nutrition</Link>
                    </li>
                    <li>
                        <Link to={`${match.url}/storage`} activeClassName="tab-active">Storage</Link>
                    </li>
                </ul>
            </div>
        </div>
        <Routes>
            <Route path={`${match.url}`}>
                <ProductDetailInfo description={product.description} price={product.price} />
            </Route>
            <Route path={`${match.url}/nutrition`}>
                <ProductDetailNutrition {...product.nutrition} />
            </Route>
            <Route path={`${match.url}/storage`}>
                <ProductDetailStorage storage={product.storage} />
            </Route>
        </Routes>
    </div>
}

export default ProductDetails;