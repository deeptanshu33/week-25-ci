import { prismaClient } from "@repo/db/dbClient"

export default async function Home() {
  const user = await prismaClient.user.findFirst()
  return (
    <div>
      {user?.username}
      {user?.password}
    </div>
  );
}
