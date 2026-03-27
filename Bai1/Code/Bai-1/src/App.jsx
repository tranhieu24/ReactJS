import './App.css'
import ProductCard  from './components/ProductCard/ProductCard' 
import Prpductimg from './components/ProductCard/ao.webp'
function App() {

  return (
    <>
      <ProductCard 
        image={Prpductimg}
        name="Áo thun React"
        price={199000}/>
        
    </>
  )
}

export default App
