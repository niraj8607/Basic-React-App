import "./App.css";
import Title from "./Title"; 
import ProductTab from "./ProductTab";
import MsgBoxTab from "./MsgBoxTab";

function App(){
  return(
    <>
      {/* Render title component */}
      {/* <h2>I am App component</h2> */}
      {/* <Title></Title>
      <Description></Description>
      <Title></Title>
      <Description></Description> */}

      <MsgBoxTab/>
      <ProductTab></ProductTab>
    </>
  )
};

export default App
