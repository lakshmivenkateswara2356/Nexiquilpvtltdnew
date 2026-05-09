import { useState } from "react";
import { X, Paperclip, Image, ArrowUp } from "lucide-react";

export default function ChatSupport() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Floating Button */}
      {!open && (
        <button
          onClick={() => setOpen(true)}
          className="fixed bottom-6 left-6 backdrop-blur-[20px] bg-[#2F7FB5] text-white w-14  h-14 rounded-full shadow-lg flex items-center justify-center"
        >
          💬
        </button>
      )}

      {open && (
        <>
          {/* Blur Background */}
          <div className="fixed inset-0  backdrop-blur-[3px] bg-black/10 z-40" />

          {/* Chat Window */}
          <div className="fixed bottom-6 left-6 w-[560px] h-[520px] z-50">

            <div
              className="
              flex flex-col h-full
              rounded-3xl
              backdrop-blur-sm
              bg-black/10
              border border-white/40
              shadow-[0_10px_40px_rgba(0,0,0,0.25)]
              overflow-hidden
              "
            >

              {/* Header */}
              <div className="bg-[#3A86B6] text-white px-4 py-3 flex items-center justify-between">

                <div className="flex items-center gap-2">
                  <img
                    src="https://images.unsplash.com/photo-1580489944761-15a19d654956"
                    className="w-8 h-8 rounded-full"
                  />

                  <div>
                    <p className="text-sm font-semibold">
                      Lawyer Priya Sharma
                    </p>
                    <p className="text-xs opacity-80">
                      ACTIVE NOW · 5m ago
                    </p>
                  </div>
                </div>

                <button onClick={() => setOpen(false)}>
                  <X size={18} />
                </button>

              </div>

              {/* Chat Body */}
              <div className="flex-1 p-4 backdrop-blur-md space-y-3 overflow-y-auto text-sm">

                <div className="text-center text-xs text-gray-400">
                  TODAY
                </div>

                {/* Lawyer message */}
                <div className="bg-white/80 backdrop-blur-md p-3 rounded-xl max-w-[75%] shadow">
                  Hello! I'm Priya Sharma. How can I assist you
                  with your legal query today?
                </div>

                {/* User message */}
                <div className="ml-auto bg-[#c22e2e] text-white p-3 rounded-xl max-w-[75%]">
                  Hi Priya, I have a question regarding a
                  contract I'm reviewing.
                </div>

                {/* Lawyer response */}
                <div className="bg-white/80 backdrop-blur-md p-3 rounded-xl max-w-[75%] shadow">
                  Certainly! I specialize in corporate law.
                  Feel free to share the details or upload
                  the document here.
                </div>

              </div>

              {/* Input Section */}
              <div className="p-3 bg-white/7 backdrop-blur-[10px] border-t flex items-center gap-2">

                <button className="text-gray-500">
                  <Paperclip size={18} />
                </button>

                <button className="text-gray-500">
                  <Image size={18} />
                </button>

                <input
                  placeholder="Message to Priya S..."
                  className="flex-1 bg-transparent outline-none text-sm"
                />

                <button className="bg-white rounded-full p-2 shadow">
                  <ArrowUp size={18} className="text-[#2F7FB5]" />
                </button>

              </div>

            </div>

          </div>
        </>
      )}
    </>
  );
}