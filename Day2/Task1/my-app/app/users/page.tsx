type User = {
  id: number
  name: string
  username: string
  email: string
  website: string
}

export default async function UsersPage() {
  const response = await fetch("https://jsonplaceholder.typicode.com/users")

  if (!response.ok) {
    throw new Error("Failed to fetch users")
  }

  const users: User[] = await response.json()

  return (
    <main>
      <h1>Users List</h1>

      {users.map((user) => (
        <section key={user.id}>
          <h2>{user.name}</h2>
          <p>Username: {user.username}</p>
          <p>Email: {user.email}</p>
          <p>Website: {user.website}</p>
        </section>
      ))}
    </main>
  );
}