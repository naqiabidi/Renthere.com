import Review from '@/models/Review';
import Product from '@/models/Product';
import Business from '@/models/Business';

/**
 * Recalculates average ratings and review counts for a Product and its associated Business profile.
 */
export async function updateProductAndBusinessRating(productId: string): Promise<void> {
  // 1. Calculate Product average rating
  const productReviews = await Review.find({ productId });
  const totalReviews = productReviews.length;
  let averageRating = 0;

  if (totalReviews > 0) {
    const sum = productReviews.reduce((acc, r) => acc + r.rating, 0);
    averageRating = parseFloat((sum / totalReviews).toFixed(1));
  }

  const product = await Product.findById(productId);
  if (product) {
    product.rating = averageRating;
    product.totalReviews = totalReviews;
    await product.save();

    // 2. Calculate associated Business average rating (average of its listed products)
    const businessProducts = await Product.find({ businessId: product.businessId, totalReviews: { $gt: 0 } });
    const totalBusinessReviews = await Review.countDocuments({
      productId: { $in: await Product.find({ businessId: product.businessId }).distinct('_id') },
    });

    let businessAverageRating = 0;
    if (businessProducts.length > 0) {
      const sumOfProductRatings = businessProducts.reduce((acc, p) => acc + p.rating, 0);
      businessAverageRating = parseFloat((sumOfProductRatings / businessProducts.length).toFixed(1));
    }

    const business = await Business.findById(product.businessId);
    if (business) {
      business.rating = businessAverageRating;
      business.totalReviews = totalBusinessReviews;
      await business.save();
    }
  }
}
