import {
  deleteUser,
  insertUser,
  insertUserPreferences,
  selectUser,
  updateUser
} from "@/lib/user";

export default async function Home() {
  // await deleteUser();
  // const user = await insertUser();
  // await insertUserPreferences();
  // await updateUser();

  const user = await selectUser();
  console.log(user);
  return <div></div>;
}
