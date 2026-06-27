import { useEffect, useState } from "react";
import ProductCard from "./components/ProductCard";
import { PageSize } from "./constants";
import Pagination from "./components/Pagination";




function App() {
  const [products, setProducts] = useState([])
  const [currPage, setCurrPage] = useState(0)
 
  const fetchData=async ()=>{
    const data=await fetch("https://dummyjson.com/products?limit=500")
    const response= await data.json()
    setProducts(response.products)
  }
  const HandlePageChange=(n)=>{
    setCurrPage(n)
  }
  useEffect(()=>{
    fetchData();
  },[])
  const totalProducts=products.length
  const noOfPages=Math.ceil(totalProducts/PageSize)
  const start=currPage*PageSize
  const end=start+PageSize
  
  return !products.length? <h1>No products found</h1>: (
    <>
      <div>
        <div className="contain">
        {products.slice(start,end).map((p) => (
          <ProductCard
            key={p.id}
            image={p.thumbnail}
            title={p.title}
          />
        ))}
        <Pagination HandlePageChange={HandlePageChange} noOfPages={noOfPages}/>
        </div>
      </div>
    </>
  )
}

export default App
