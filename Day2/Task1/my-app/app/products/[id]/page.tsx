type Props = {
  params: Promise<{ id: string }>
}

export default async function ProductPage({ params }: Props) {
  const { id } = await params

  const products = [
    { id: "1", name: "Laptop", price: 50000 },
    { id: "2", name: "Phone", price: 25000 },
    { id: "3", name: "Headphones", price: 3000 },
  ]

  const product = products.find((item) => item.id === id)

  if (!product) {
    return <h1>Product not found!</h1>
  }

  return (
    <main>
      <h1>{product.name}</h1>
      <p>Product ID: {product.id}</p>
      <p>Price: ₹{product.price}</p>
    </main>
  )
}