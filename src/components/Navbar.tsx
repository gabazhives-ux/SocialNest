import { getSessionUser } from "@/lib/auth";
import NavbarClient from "./NavbarClient";

export default async function Navbar() {
  const user = await getSessionUser();

  // Strip down user object to only what client navbar needs
  const sanitizedUser = user
    ? {
        name: user.name,
        role: user.role,
      }
    : null;

  return <NavbarClient user={sanitizedUser} />;
}
