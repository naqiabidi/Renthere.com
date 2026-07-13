import { GET as productsGET } from '../products/route';

// Alias for products search
export async function GET(req: Request) {
  return productsGET(req);
}
