import Carousel from "@/components/carousel";
import CreateNoteButton from "@/components/create-note-button";
import Footer from "@/components/footer";
import Header from "@/components/header";
import { Show, SignInButton, SignUpButton, UserButton } from "@clerk/nextjs";

// 2 different user ui based on whether the user has logged in or not

const data = [
  {
    id: 1,
    image:
      "https://i.pinimg.com/1200x/1e/2a/11/1e2a11ba6b7748225a97a52374511071.jpg",
    title: "",
  },
  {
    id: 2,
    image:
      "https://i.pinimg.com/736x/eb/a0/72/eba072ab57d0505623c4c43bb2ab3523.jpg",
    title: "",
  },
  {
    id: 3,
    image:
      "https://i.pinimg.com/1200x/32/45/79/324579010135f0e14b07847f088146ed.jpg",
    title: "",
  },
];

export default function Home() {
  return (
    <div className="w-full min-h-screen bg-gray-50 flex flex-col">
      <Header />

      {/* Hero / Carousel */}
      <div className="max-w-full ">
        <Carousel items={data} />
      </div>

      {/* Main Section */}
      <div className="max-w-6xl mx-auto w-full px-6 mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Create Post Card */}
        <div className="bg-white shadow-sm hover:shadow-md transition rounded-2xl p-6 flex flex-col justify-between">
          <div>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">
              Create a new note
            </h2>
            <p className="text-gray-600 text-sm">
              Quickly jot down your thoughts, ideas, or tasks.
            </p>
          </div>

          <CreateNoteButton />
        </div>

        {/* Info Card */}
        <div className="bg-white shadow-sm hover:shadow-md transition rounded-2xl p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-3">
            Why Notes?
          </h2>
          <p className="text-gray-600 leading-relaxed text-sm">
            Notes is the best place to capture quick thoughts or save longer
            content with checklists, images, links, scanned documents, or
            sketches. With seamless sync, your notes are always available across
            all your devices.
          </p>
        </div>
      </div>

      {/* Push footer down */}
      <div className="grow" />

      <Footer />
    </div>
  );
}
