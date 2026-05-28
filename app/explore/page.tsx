import PromptCenter from "@/components/community/PromptCenter";
import CommunityFeed from "@/components/community/CommunityFeed";

export default function ExplorePage() {
  return (
    <main className="min-h-screen bg-[#FAFAFA] text-gray-900 selection:bg-indigo-100 selection:text-indigo-900 relative">
      {/* Background decorations for the premium soft aesthetic */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden flex justify-center items-start z-0">
        <div className="w-[800px] h-[500px] bg-gradient-to-r from-blue-100/40 via-purple-100/40 to-pink-100/40 blur-[100px] rounded-full transform -translate-y-1/2 opacity-70" />
      </div>

      <div className="relative z-10 pt-24 pb-20">
        {/* Header Section */}
        <div className="text-center mb-10 px-4">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight text-gray-900 mb-6 drop-shadow-sm">
            Explore the Extraordinary
          </h1>
          <p className="text-gray-500 text-lg md:text-xl font-light max-w-2xl mx-auto">
            Discover, get inspired, and remix stunning AI creations from the
            community
          </p>
        </div>

        {/* Sticky Prompt Center */}
        <div className="sticky top-6 z-50 mb-16">
          <PromptCenter />
        </div>

        {/* Feed */}
        <CommunityFeed />
      </div>
    </main>
  );
}
