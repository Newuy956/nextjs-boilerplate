
"use client";

import { useState } from "react";

type Message = {
  id: number;
  text: string;
  mine: boolean;
  time: string;
};

type Chat = {
  id: number;
  name: string;
  username: string;
  avatar: string;
  online: boolean;
  messages: Message[];
};

const initialChats: Chat[] = [
  {
    id: 1,
    name: "Алиса",
    username: "@alisa",
    avatar: "А",
    online: true,
    messages: [
      { id: 1, text: "Привет! 💜", mine: false, time: "14:20" },
      { id: 2, text: "Привет! Как дела?", mine: true, time: "14:21" },
    ],
  },
  {
    id: 2,
    name: "Вероника",
    username: "@veronika",
    avatar: "В",
    online: false,
    messages: [
      { id: 1, text: "Увидимся завтра ✨", mine: false, time: "13:45" },
    ],
  },
  {
    id: 3,
    name: "Жека",
    username: "@zheka",
    avatar: "Ж",
    online: true,
    messages: [
      { id: 1, text: "Как твой проект?", mine: false, time: "12:10" },
    ],
  },
];

export default function Home() {
  const [chats, setChats] = useState(initialChats);
  const [activeId, setActiveId] = useState(1);
  const [search, setSearch] = useState("");
  const [message, setMessage] = useState("");

  const activeChat = chats.find((chat) => chat.id === activeId);

  const filteredChats = chats.filter((chat) =>
    chat.name.toLowerCase().includes(search.toLowerCase())
  );

  function sendMessage() {
    if (!message.trim() || !activeChat) return;

    const newMessage: Message = {
      id: Date.now(),
      text: message.trim(),
      mine: true,
      time: new Date().toLocaleTimeString("ru-RU", {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    setChats((previous) =>
      previous.map((chat) =>
        chat.id === activeId
          ? { ...chat, messages: [...chat.messages, newMessage] }
          : chat
      )
    );

    setMessage("");
  }

  return (
    <main className="min-h-screen bg-[#100719] text-white">
      <div className="mx-auto flex min-h-screen max-w-[1500px]">
        <aside className="flex w-[290px] shrink-0 flex-col border-r border-[#382044] bg-[#190d24] max-md:w-[110px]">
          <div className="flex items-center gap-3 border-b border-[#382044] p-5">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-purple-500 to-fuchsia-700 text-2xl shadow-lg shadow-purple-900/40">
              ☾
            </div>
            <div className="max-md:hidden">
              <h1 className="text-xl font-bold tracking-wide">MOONLY</h1>
              <p className="text-xs text-purple-300">MESSENGER</p>
            </div>
          </div>

          <div className="p-4">
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Поиск чатов..."
              className="w-full rounded-xl border border-[#493052] bg-[#261532] px-3 py-3 text-sm outline-none placeholder:text-purple-300/50 focus:border-purple-400 max-md:hidden"
            />
            <div className="hidden text-center text-2xl max-md:block">⌕</div>
          </div>

          <div className="flex-1 overflow-y-auto px-2">
            <p className="px-3 pb-3 text-xs font-semibold uppercase tracking-widest text-purple-300/60 max-md:hidden">
              Сообщения
            </p>

            {filteredChats.map((chat) => (
              <button
                key={chat.id}
                onClick={() => setActiveId(chat.id)}
                className={`mb-2 flex w-full items-center gap-3 rounded-2xl p-3 text-left transition ${
                  activeId === chat.id
                    ? "bg-[#48245e]"
                    : "hover:bg-[#2b1937]"
                }`}
              >
                <div className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-purple-500 to-fuchsia-800 text-lg font-bold">
                  {chat.avatar}
                  {chat.online && (
                    <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-[#190d24] bg-green-400" />
                  )}
                </div>
                <div className="min-w-0 flex-1 max-md:hidden">
                  <p className="font-semibold">{chat.name}</p>
                  <p className="truncate text-xs text-purple-200/60">
                    {chat.messages[chat.messages.length - 1]?.text}
                  </p>
                </div>
              </button>
            ))}
          </div>

          <div className="border-t border-[#382044] p-4">
            <button className="flex w-full items-center gap-3 rounded-xl p-2 hover:bg-[#2b1937]">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-fuchsia-500 to-purple-800 font-bold">
                В
              </div>
              <div className="text-left max-md:hidden">
                <p className="text-sm font-semibold">Мой профиль</p>
                <p className="text-xs text-purple-300">@vika</p>
              </div>
              <span className="ml-auto text-purple-300 max-md:hidden">⚙</span>
            </button>
          </div>
        </aside>

        <section className="flex min-w-0 flex-1 flex-col">
          {activeChat ? (
            <>
              <header className="flex items-center gap-3 border-b border-[#382044] bg-[#190d24] px-5 py-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-purple-500 to-fuchsia-800 font-bold">
                  {activeChat.avatar}
                </div>
                <div>
                  <h2 className="font-semibold">{activeChat.name}</h2>
                  <p className="text-xs text-purple-300">
                    {activeChat.online ? "В сети" : activeChat.username}
                  </p>
                </div>
                <div className="ml-auto flex gap-4 text-xl text-purple-200">
                  <button title="Поиск">⌕</button>
                  <button title="Информация">ⓘ</button>
                </div>
              </header>

              <div className="flex flex-1 flex-col gap-3 overflow-y-auto p-6">
                <div className="my-3 text-center">
                  <span className="rounded-full bg-[#291638] px-4 py-2 text-xs text-purple-200">
                    Сегодня
                  </span>
                </div>

                {activeChat.messages.map((item) => (
                  <div
                    key={item.id}
                    className={`flex ${item.mine ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-[75%] rounded-2xl px-4 py-3 shadow-lg ${
                        item.mine
                          ? "rounded-br-sm bg-gradient-to-br from-purple-600 to-fuchsia-700"
                          : "rounded-bl-sm border border-[#493052] bg-[#291638]"
                      }`}
                    >
                      <p className="break-words text-sm">{item.text}</p>
                      <p className="mt-1 text-right text-[10px] text-white/60">
                        {item.time} {item.mine ? "✓✓" : ""}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="border-t border-[#382044] bg-[#190d24] p-4">
                <div className="flex items-center gap-3 rounded-2xl border border-[#493052] bg-[#261532] p-2">
                  <button className="px-2 text-xl text-purple-300" title="Прикрепить">
                    +
                  </button>
                  <input
                    value={message}
                    onChange={(event) => setMessage(event.target.value)}
                    onKeyDown={(event) => {
                      if (event.key === "Enter") sendMessage();
                    }}
                    placeholder="Написать сообщение..."
                    className="min-w-0 flex-1 bg-transparent px-2 py-2 text-sm outline-none placeholder:text-purple-300/50"
                  />
                  <button
                    onClick={sendMessage}
                    className="rounded-xl bg-gradient-to-r from-purple-600 to-fuchsia-600 px-5 py-3 font-semibold transition hover:brightness-110"
                  >
                    ➤
                  </button>
                </div>
              </div>
            </>
          ) : (
            <div className="flex flex-1 items-center justify-center text-purple-300">
              Выбери чат
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
