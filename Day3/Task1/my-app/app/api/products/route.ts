type Product = {
  id: number;
  name: string;
  price: number;
};

const products: Product[] = [
  { id: 1, name: "Laptop", price: 50000 },
  { id: 2, name: "Headphones", price: 2000 },
  { id: 3, name: "Keyboard", price: 1500 },
];

// GET - Fetch all products
export async function GET() {
  return Response.json({
    success: true,
    products,
  });
}

// POST - Add a new product
export async function POST(request: Request) {
  const body = await request.json();

  if (!body.name || typeof body.price !== "number") {
    return Response.json(
      { message: "Name and valid price are required" },
      { status: 400 }
    );
  }

  const newProduct: Product = {
    id: products.length + 1,
    name: body.name,
    price: body.price,
  };

  products.push(newProduct);

  return Response.json(
    {
      success: true,
      message: "Product added successfully",
      product: newProduct,
    },
    { status: 201 }
  );
}