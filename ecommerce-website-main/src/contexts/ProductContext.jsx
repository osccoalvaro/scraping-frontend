import { createContext, useState, useEffect } from "react";

export const ProductContext = createContext();

const ProductProvider = ({ children }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch("http://localhost:3001/api/products/grouped?category=Procesadores");
        const data = await response.json();

        console.log("Datos desde el backend:", data);

        if (data.success) {
          setProducts(data.products);
        } else {
          setProducts([]); // si la API responde pero sin success
        }
      } catch (error) {
        console.error("Error al obtener productos:", error);
        setProducts([]);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  return (
    <ProductContext.Provider value={{ products, loading }}>
      {children}
    </ProductContext.Provider>
  );
};

export default ProductProvider;
