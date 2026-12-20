import React, { useState, useEffect, useContext, createContext } from "react";

const API = "https://restapi.munaa.dev/api/v1/products";

const ProductContext = createContext({
  products: [],
  status: "loading",
});

export const ProductProvider = ({ children }) => {
  const [products, setProducts] = useState([]);
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    // The API is paginated, so walk every page to get the full catalog.
    const fetchAll = async () => {
      try {
        let page = 1;
        let pages = 1;
        const all = [];
        do {
          const response = await fetch(`${API}?page=${page}`, {
            headers: { "Content-Type": "application/json" },
          });
          const responseData = await response.json();
          all.push(...(responseData.data || []));
          pages = responseData.pages || 1;
          page += 1;
        } while (page <= pages);
        setProducts(all);
        setStatus("ready");
      } catch (err) {
        console.log("error PRODUCTS", err);
        setStatus("error");
      }
    };
    fetchAll();
  }, []);

  return (
    <ProductContext.Provider value={{ products, status }}>
      {children}
    </ProductContext.Provider>
  );
};

export const useProduct = () => {
  const context = useContext(ProductContext);
  if (!context) {
    throw new Error("useProduct must be used within a ProductProvider");
  }
  return context;
};
