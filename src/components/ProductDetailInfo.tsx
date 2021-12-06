interface ProductDetailInfoProps {
    description: string;
    price: number;
}

const ProductDetailInfo = ({ price, description }: ProductDetailInfoProps) => {
    return <><p>
        {description} sold at <strong>${price}</strong> per piece.
    </p>
        <button>${price}</button></>;
}

export default ProductDetailInfo;