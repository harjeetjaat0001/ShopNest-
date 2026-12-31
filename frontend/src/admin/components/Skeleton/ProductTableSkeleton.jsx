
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
              <div className="admin-skeleton-product-info">
                <div className="admin-skeleton admin-skeleton-image"></div>
                <div className="admin-skeleton admin-skeleton-name"></div>
              </div>
            </td>

            <td>
              <div className="admin-skeleton admin-skeleton-category"></div>
            </td>

            <td>
              <div className="admin-skeleton admin-skeleton-price"></div>
            </td>

            <td>
              <div className="admin-skeleton admin-skeleton-stock"></div>
            </td>

            <td>
              <div className="admin-skeleton admin-skeleton-actions"></div>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default ProductTableSkeleton;
