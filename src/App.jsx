import {BrowserRouter, Route, Routes} from 'react-router-dom';
import ProductList from './components/ProductList';
import ProductForm from './components/ProductForm';
import Header from './components/Header';

function App() {
  
  //genera una pagina basica con rutas para la lista de productos y el formulario de productos
  
  return (
    <BrowserRouter>
      <div className="container mx-auto">

        {/* <Header /> */}
        <Routes>
          <Route path="/" element={<ProductList />} />
          <Route path="/nuevo-producto" element={<ProductForm />} />
          <Route path="/nuevo-producto/:id" element={<ProductForm />} />
        </Routes>

      </div>
    
    </BrowserRouter>
  )
}

export default App
