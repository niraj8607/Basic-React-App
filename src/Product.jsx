import "./Product.css";

function Product({title, price}){
  // let isDiscount = price > 30000 ? "Discount: 5%" : "Not Discount";
  const isDiscount = price >=30000;
  const styles = {backgroundColor : isDiscount ? "blue" : null};
    return(
   <div className="Product" style = {styles}>
     <h3>{title}</h3>
     <h5>Price : {price}</h5>
     {isDiscount && <p>Discount of 5%</p>}
   </div>
    );
};

export default Product;