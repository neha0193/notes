import { LuNotebookText } from "react-icons/lu";
import { Show, SignInButton, SignUpButton, UserButton } from "@clerk/nextjs";
import Link from "next/link";

export default function Header() {
  return (
    <header className="w-full bg-white border-b shadow-sm">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <LuNotebookText className="text-2xl text-gray-800" />
          <span className="text-xl font-semibold text-gray-900 tracking-tight">
            Notes
          </span>
        </Link>

        {/* Right side */}
        <div className="flex items-center gap-3">
          
          <Show when="signed-out">
            <SignInButton mode="modal">
              <button className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-black hover:bg-gray-100 rounded-lg transition">
                Log in
              </button>
            </SignInButton>

            <SignUpButton mode="modal">
              <button className="px-4 py-2 text-sm font-medium bg-black text-white rounded-lg hover:bg-gray-800 transition">
                Sign up
              </button>
            </SignUpButton>
          </Show>

          <Show when="signed-in">
            
            {/* My Notes button */}
            <Link href="/user">
              <button className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-black bg-gray-100 hover:bg-gray-200 rounded-lg transition">
                My Notes
              </button>
            </Link>

            {/* Divider */}
            <div className="h-6 w-px bg-gray-200" />

            {/* User */}
            <UserButton />

          </Show>

        </div>
      </div>
    </header>
  );
}