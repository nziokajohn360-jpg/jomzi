function ProductStatus({isAvailable}){
    return(
        <p>
            {isAvailable ? "Available Now" : "Coming Soon"}
        </p>
    )
}

export default ProductStatus;