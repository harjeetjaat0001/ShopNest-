
const ProductSkeleton = () => {
  return (
    <div className="products-grid">
      {Array.from({ length: 8 }).map((_, index) => (
        <div className="product-skeleton" key={index}>
          <div className="skeleton-image"></div>

          <div className="skeleton-info">
            <div className="skeleton-title"></div>
            <div className="skeleton-price"></div>
            <div className="skeleton-stock"></div>
            <div className="skeleton-button"></div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ProductSkeleton;
