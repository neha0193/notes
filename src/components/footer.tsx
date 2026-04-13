export default function Footer() {
  return (
    <footer className="w-full border-t bg-white mt-16">
      <div className="max-w-6xl mx-auto px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-sm text-gray-500">
          © {new Date().getFullYear()} Notes. All rights reserved.
        </p>

        <p className="text-sm text-gray-400">Built with ❤️</p>
      </div>
    </footer>
  );
}
