import { useState } from 'react';
import { initialMessages } from '../data/clinicData';

const MessagesView = () => {
  const [conversations, setConversations] = useState(initialMessages);
  const [activeId, setActiveId] = useState(initialMessages[0]?.id || null);
  const [draft, setDraft] = useState('');

  const activeConversation = conversations.find((c) => c.id === activeId) || conversations[0];

  const handleSelect = (id) => {
    setActiveId(id);
    setConversations((prev) =>
      prev.map((c) => (c.id === id ? { ...c, unread: false } : c))
    );
  };

  const handleSend = (e) => {
    e.preventDefault();
    const text = draft.trim();
    if (!text || !activeConversation) return;

    const now = new Date().toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
    });

    setConversations((prev) =>
      prev.map((c) =>
        c.id === activeConversation.id
          ? {
              ...c,
              unread: false,
              lastTime: now,
              thread: [
                ...c.thread,
                { id: `msg-${Date.now()}`, sender: 'doctor', text, time: now },
              ],
            }
          : c
      )
    );
    setDraft('');
  };

  return (
    <section className="max-w-[1600px] mx-auto w-full grid grid-cols-1 lg:grid-cols-[360px_1fr] gap-8 items-start">
      <aside className="bg-white rounded-2xl p-5 shadow-sm text-left">
        <h2 className="text-xl font-extrabold text-[#07263E] mb-4">Messages</h2>
        <div className="flex flex-col gap-2">
          {conversations.map((conv) => {
            const isActive = conv.id === activeConversation?.id;
            const latest = conv.thread[conv.thread.length - 1];

            return (
              <button
                key={conv.id}
                type="button"
                onClick={() => handleSelect(conv.id)}
                className={`w-full flex items-start gap-3 p-3 rounded-xl text-left transition-colors cursor-pointer ${
                  isActive ? 'bg-[#D8FCF7]' : 'hover:bg-[#F6F7F8]'
                }`}
              >
                <div
                  className="w-11 h-11 rounded-full flex items-center justify-center shrink-0 text-xs font-bold text-[#07263E]"
                  style={{ backgroundColor: conv.color }}
                >
                  {conv.initials}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-bold text-[#07263E] truncate">{conv.patientName}</span>
                    <span className="text-[11px] text-[#707070] shrink-0">{conv.lastTime}</span>
                  </div>
                  <p className="text-xs text-[#707070] truncate mt-0.5">{latest?.text}</p>
                </div>
                {conv.unread && (
                  <span className="w-2.5 h-2.5 rounded-full bg-[#01F0D0] shrink-0 mt-1.5" aria-label="Unread" />
                )}
              </button>
            );
          })}
        </div>
      </aside>

      <div className="bg-white rounded-2xl p-6 shadow-sm flex flex-col min-h-[420px] text-left">
        {activeConversation ? (
          <>
            <div className="flex items-center gap-3 pb-4 border-b border-[#F6F7F8]">
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold text-[#07263E]"
                style={{ backgroundColor: activeConversation.color }}
              >
                {activeConversation.initials}
              </div>
              <div>
                <h3 className="text-base font-extrabold text-[#07263E]">{activeConversation.patientName}</h3>
                <p className="text-xs text-[#707070]">Secure patient messaging (demo)</p>
              </div>
            </div>

            <div className="flex-1 py-5 flex flex-col gap-3 overflow-y-auto max-h-[360px] custom-scrollbar">
              {activeConversation.thread.map((msg) => {
                const isDoctor = msg.sender === 'doctor';
                return (
                  <div
                    key={msg.id}
                    className={`flex flex-col max-w-[80%] ${isDoctor ? 'self-end items-end' : 'self-start items-start'}`}
                  >
                    <div
                      className={`px-4 py-2.5 rounded-2xl text-sm ${
                        isDoctor
                          ? 'bg-[#07263E] text-white rounded-br-sm'
                          : 'bg-[#F6F7F8] text-[#07263E] rounded-bl-sm'
                      }`}
                    >
                      {msg.text}
                    </div>
                    <span className="text-[11px] text-[#707070] mt-1 px-1">{msg.time}</span>
                  </div>
                );
              })}
            </div>

            <form onSubmit={handleSend} className="pt-4 border-t border-[#F6F7F8] flex gap-3">
              <input
                type="text"
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                placeholder="Write a reply..."
                aria-label="Message reply"
                className="flex-1 rounded-full border border-[#E3E4E6] bg-[#F6F7F8] px-4 py-2.5 text-sm text-[#07263E] focus:outline-none focus:border-[#01F0D0] focus:bg-white transition-colors"
              />
              <button
                type="submit"
                disabled={!draft.trim()}
                className="px-6 py-2.5 rounded-full bg-[#01F0D0] hover:bg-[#01d4b8] disabled:opacity-40 text-[#07263E] font-bold text-sm transition-colors cursor-pointer disabled:cursor-not-allowed"
              >
                Send
              </button>
            </form>
          </>
        ) : (
          <p className="text-sm text-[#707070]">Select a conversation to view messages.</p>
        )}
      </div>
    </section>
  );
};

export default MessagesView;
