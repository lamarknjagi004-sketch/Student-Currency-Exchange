import { withAuth } from "next-auth/middleware";

export default withAuth({
  pages: {
    signIn: "/login",
  },
});

export const config = {
  // Specify the routes you want to protect
  matcher: [
    "/create-offer", 
    "/offer-detail", 
    "/chat", 
    "/profile",
    "/transaction-complete",
  ],
};
