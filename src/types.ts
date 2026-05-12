export type Product = {
  id: number;
  title: string;
  price: number;
  thumbnail: string;
  rating: number;
  availabilityStatus: string;
  category: string;
};

export type ProductsResponse = {
  products: Product[];
};