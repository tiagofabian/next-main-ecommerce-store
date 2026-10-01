import Gallery from "@/app/(atoms)/components/Gallery";
import { ProductInfo } from "@/app/(atoms)/components/ProductInfo";
import { ProductCard } from "@/app/(atoms)/components/ProductCard";
import { getProductDetails, getRelatedProducts } from "@/lib/actions/actions";


const ProductDetails = async (
  { params }: { params: { productId: string } }
) => {
  const productDetails = await getProductDetails(params.productId);
  const relatedProducts = await getRelatedProducts(params.productId);

  return (
    <>
      <div className="flex justify-center items-start gap-16 py-10 px-5 max-md:items-center">
        <Gallery productMedia={productDetails.media} />
        <ProductInfo productInfo={productDetails} />
      </div>

      <div className="flex flex-col items-center px-10 py-5 max-md:px-3">
        <p className="text-heading3-bold">Related Products</p>
        <div className="flex flex-wrap">
          {relatedProducts?.map((product: ProductType) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      </div>
    </>
  )
}

export default ProductDetails

export const dynamic = 'force-dynamic'