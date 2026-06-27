const Pagination=({noOfPages,HandlePageChange})=>{
  return (
    <div className="pagination-container">
           {[...Array(noOfPages).keys()].map((n)=>(
              <span className="page-number" key={n} onClick={()=>HandlePageChange(n)}>{n+1}</span>
           ))}
        </div>
  )
}
export default Pagination