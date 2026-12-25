
const ProductTableSkeleton = () => {
  return (
    <table className="admin-products-table skeleton-table">
      <thead>
        <tr>
          <th>Product</th>
          <th>Category</th>
          <th>Price</th>
          <th>Stock</th>
          <th>Actions</th>
        </tr>
      </thead>

      <tbody>
        {[1, 2, 3, 4, 5].map((item) => (
          <tr key={item}>
            <td>
              <div className="skeleton-product-info">
                <div className="skeleton skeleton-image"></div>
                <div className="skeleton skeleton-name"></div>
              </div>
            </td>

            <td>
              <div className="skeleton skeleton-category"></div>
            </td>

            <td>
              <div className="skeleton skeleton-price"></div>
            </td>

            <td>
              <div className="skeleton skeleton-stock"></div>
            </td>

            <td>
              <div className="skeleton skeleton-actions"></div>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default ProductTableSkeleton;
