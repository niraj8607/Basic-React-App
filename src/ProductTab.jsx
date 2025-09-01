import Product from "./Product.jsx";

function ProductTab(){
    return(
        <>
        <Product title = "Mobile" price = {30000}/>
        <Product title ="Laptop" price = {60000} />
        <Product title = "Pen" price={10} />
        </>
    );
};

export default ProductTab;