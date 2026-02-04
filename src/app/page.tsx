import SignUp from "./signup/page";
import ViewData from "./viewuser/page";

export default function Page() {
  return (
    <div className="w-full mx-auto mt-10">
      {/* <h1 className="text-2xl font-bold mb-4">Sign Up</h1> */}
      <SignUp />
      <ViewData />
    </div>
  );
}
