
"use client";

import { useEffect, useRef, useState } from "react";

type Message = {
  id: number;
  text: string;
  mine: boolean;
  time: string;
  image?: string;
  audio?: string;
};

type Chat = {
  id: number;
  name: string;
  username: string;
  avatar: string;
  online: boolean;
  messages: Message[];
  archived?: boolean;
  pinned?: boolean;
};

type Story = {
  id: number;
  name: string;
  avatar: string;
  color: string;
  own?: boolean;
  text?: string;
};

const initialChats: Chat[] = [
  {
    id: 1, name: "Алиса", username: "@alisa", avatar: "А",
    online: true, messages: [
      { id: 1, text: "Привет! 💜", mine: false, time: "14:20" },
      { id: 2, text: "Привет! Как дела?", mine: true, time: "14:21" },
    ],
  },
  {
    id: 2, name: "Вероника", username: "@veronika", avatar: "В",
    online: false, messages: [
      { id: 1, text: "Увидимся завтра ✨", mine: false, time: "13:45" },
    ],
  },
  {
    id: 3, name: "Жека", username: "@zheka", avatar: "Ж",
    online: true, messages: [
      { id: 1, text: "Как твой проект?", mine: false, time: "12:10" },
    ],
  },
];

const initialStories: Story[] = [
  { id: 1, name: "Моя история", avatar: "В", color: "from-fuchsia-500 to-purple-700", own: true, text: "Привет! 💜" },
  { id: 2, name: "Алиса", avatar: "А", color: "from-purple-500 to-pink-500" },
  { id: 3, name: "Вероника", avatar: "В", color: "from-violet-500 to-indigo-600" },
  { id: 4, name: "Жека", avatar: "Ж", color: "from-pink-500 to-purple-700" },
];

const emojis = [
  "💜", "❤️", "😂", "🔥", "😍", "🥰", "😢", "✨", "🌙",
  "⭐", "😘", "🤍", "😊", "🙈", "🎀", "💕", "👍", "🥳",
];

export default function Home() {
  const [chats, setChats] = useState<Chat[]>(initialChats);
  const [activeId, setActiveId] = useState(1);
  const [search, setSearch] = useState("");
  const [message, setMessage] = useState("");
  const [showEmojis, setShowEmojis] = useState(false);
  const [stories, setStories] = useState<Story[]>(initialStories);
  const [showStories, setShowStories] = useState(false);
  const [storyIndex, setStoryIndex] = useState(0);
  const [recording, setRecording] = useState(false);
  const [notice, setNotice] = useState("");
  const [modal, setModal] = useState("");
  const [showArchive, setShowArchive] = useState(false);
  const [profileName, setProfileName] = useState("Вика");
  const [username, setUsername] = useState("vika");
  const [about, setAbout] = useState("Добро пожаловать в мой профиль 💜");
  const [avatar, setAvatar] = useState("В");
  const [darkTheme, setDarkTheme] = useState(true);
  const [notifications, setNotifications] = useState(true);
  const [sound, setSound] = useState(true);
  const [showTime, setShowTime] = useState(true);
  const [registrationDate] = useState("20 декабря 2026");
  const [gift, setGift] = useState("🎁");

  const fileInput = useRef<HTMLInputElement>(null);
  const storyInput = useRef<HTMLInputElement>(null);
  const recorder = useRef<MediaRecorder | null>(null);
  const audioChunks = useRef<Blob[]>([]);
  const messageArea = useRef<HTMLDivElement>(null);

  const activeChat = chats.find((chat) => chat.id === activeId);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("moonly-data");
      if (saved) {
        const data = JSON.parse(saved);
        if (data.chats) setChats(data.chats);
        if (data.stories) setStories(data.stories);
        if (data.profileName) setProfileName(data.profileName);
        if (data.username) setUsername(data.username);
        if (data.about) setAbout(data.about);
        if (data.avatar) setAvatar(data.avatar);
        if (typeof data.darkTheme === "boolean") setDarkTheme(data.darkTheme);
        if (typeof data.notifications === "boolean") setNotifications(data.notifications);
        if (typeof data.sound === "boolean") setSound(data.sound);
        if (typeof data.showTime === "boolean") setShowTime(data.showTime);
      }
    } catch {
      setNotice("Не удалось загрузить сохранённые настройки.");
    }
  }, []);

  useEffect(() => {
    const data = {
      chats, stories, profileName, username, about, avatar,
      darkTheme, notifications, sound, showTime,
    };
    try {
      localStorage.setItem("moonly-data", JSON.stringify(data));
    } catch {
      setNotice("Не удалось сохранить данные браузера.");
    }
  }, [chats, stories, profileName, username, about, avatar, darkTheme, notifications, sound, showTime]);

  useEffect(() => {
    messageArea.current?.scrollTo({
      top: messageArea.current.scrollHeight,
      behavior: "smooth",
    });
  }, [activeId, chats]);

  const filteredChats = chats
    .filter((chat) => Boolean(chat.archived) === showArchive)
    .filter((chat) =>
      `${chat.name} ${chat.username}`.toLowerCase().includes(search.toLowerCase())
    )
    .sort((a, b) => Number(Boolean(b.pinned)) - Number(Boolean(a.pinned)));

  function currentTime() {
    return new Date().toLocaleTimeString("ru-RU", {
      hour: "2-digit",
      minute: "2-digit",
    });
  }

  function addMessage(newMessage: Message) {
    setChats((previous) =>
      previous.map((chat) =>
        chat.id === activeId
          ? { ...chat, messages: [...chat.messages, newMessage] }
          : chat
      )
    );
  }

  function sendMessage() {
    if (!message.trim() || !activeChat) return;
    addMessage({
      id: Date.now(),
      text: message.trim(),
      mine: true,
      time: currentTime(),
    });
    setMessage("");
    setShowEmojis(false);
  }

  function sendImage(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setNotice("Можно выбрать только изображение.");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setNotice("Изображение должно быть не больше 5 МБ.");
      return;
    }

    addMessage({
      id: Date.now(),
      text: "",
      mine: true,
      time: currentTime(),
      image: URL.createObjectURL(file),
    });
    event.target.value = "";
  }

  async function startRecording() {
    try {
      if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) {
        setNotice("Запись голосовых не поддерживается этим браузером.");
        return;
      }

      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      recorder.current = mediaRecorder;
      audioChunks.current = [];

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) audioChunks.current.push(event.data);
      };

      mediaRecorder.onstop = () => {
        const blob = new Blob(audioChunks.current, {
          type: mediaRecorder.mimeType || "audio/webm",
        });
        if (blob.size > 0) {
          addMessage({
            id: Date.now(),
            text: "Голосовое сообщение",
            mine: true,
            time: currentTime(),
            audio: URL.createObjectURL(blob),
          });
        }
        stream.getTracks().forEach((track) => track.stop());
        setRecording(false);
      };

      mediaRecorder.start();
      setRecording(true);
      setNotice("");
    } catch {
      setNotice("Не удалось начать запись. Проверь разрешение на микрофон.");
    }
  }

  function stopRecording() {
    if (recorder.current?.state === "recording") recorder.current.stop();
  }

  function openStory(index: number) {
    setStoryIndex(index);
    setShowStories(true);
  }

  function addStory() {
    const text = window.prompt("Напиши текст своей истории:");
    if (!text?.trim()) return;
    const ownStory: Story = {
      id: Date.now(),
      name: "Моя история",
      avatar,
      color: "from-fuchsia-500 to-purple-700",
      own: true,
      text: text.trim(),
    };
    setStories((previous) => [ownStory, ...previous.filter((s) => !s.own)]);
    setStoryIndex(0);
    setShowStories(true);
  }

  function addContact() {
    if (chats.length >= 10) {
      setNotice("В прототипе можно создать не больше 10 чатов.");
      return;
    }
    const name = window.prompt("Имя нового контакта:");
    if (!name?.trim()) return;
    const newId = Date.now();
    const newChat: Chat = {
      id: newId,
      name: name.trim(),
      username: "@user" + newId.toString().slice(-4),
      avatar: name.trim()[0].toUpperCase(),
      online: false,
      messages: [],
    };
    setChats((previous) => [...previous, newChat]);
    setActiveId(newId);
    setShowArchive(false);
    setNotice("Новый демонстрационный чат создан.");
  }

  function clearChat() {
    if (!activeChat) return;
    if (!window.confirm("Очистить все сообщения этого чата?")) return;
    setChats((previous) =>
      previous.map((chat) =>
        chat.id === activeId ? { ...chat, messages: [] } : chat
      )
    );
    setModal("");
  }

  function resetDemo() {
    if (!window.confirm("Сбросить чаты, истории и настройки прототипа?")) return;
    setChats(initialChats);
    setStories(initialStories);
    setActiveId(1);
    setProfileName("Вика");
    setUsername("vika");
    setAbout("Добро пожаловать в мой профиль 💜");
    setAvatar("В");
    setDarkTheme(true);
    setNotifications(true);
    setSound(true);
    setShowTime(true);
    setSearch("");
    setShowArchive(false);
    setModal("");
    localStorage.removeItem("moonly-data");
  }

  const pageBg = darkTheme ? "bg-[#100719] text-white" : "bg-[#f5effa] text-[#241331]";
  const panelBg = darkTheme ? "bg-[#190d24]" : "bg-white";
  const cardBg = darkTheme ? "bg-[#261532]" : "bg-[#f0e5f7]";
  const borderColor = darkTheme ? "border-[#382044]" : "border-purple-200";
  const mutedText = darkTheme ? "text-purple-300" : "text-purple-700";

  return (
    <main className={`min-h-screen ${pageBg}`}>
      <div className="mx-auto flex min-h-screen max-w-[1500px]">
        <aside className={`flex w-[290px] shrink-0 flex-col border-r ${borderColor} ${panelBg} max-md:w-[85px]`}>
          <div className={`flex items-center gap-3 border-b ${borderColor} p-5`}>
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-purple-500 to-fuchsia-700 text-2xl">☾</div>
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
              className={`w-full rounded-xl border ${borderColor} ${cardBg} px-3 py-3 text-sm outline-none placeholder:text-purple-300/50 focus:border-purple-400 max-md:hidden`}
            />
            <div className="hidden text-center text-2xl max-md:block">⌕</div>
          </div>

          <div className="px-3 pb-4">
            <div className="mb-3 flex items-center justify-between max-md:justify-center">
              <p className="text-xs font-semibold uppercase tracking-widest text-purple-300/60 max-md:hidden">Истории</p>
              <button onClick={addStory} title="Добавить историю" className="rounded-lg px-2 py-1 text-purple-300 hover:bg-[#48245e]">＋</button>
            </div>
            <div className="flex gap-3 overflow-x-auto pb-2 max-md:flex-col max-md:items-center">
              {stories.map((story, index) => (
                <button key={story.id} onClick={() => openStory(index)} className="flex shrink-0 flex-col items-center gap-1">
                  <div className={`rounded-full bg-gradient-to-br ${story.color} p-[3px]`}>
                    <div className={`flex h-12 w-12 items-center justify-center rounded-full border-2 ${darkTheme ? "border-[#190d24]" : "border-white"} bg-[#291638] text-lg font-bold`}>
                      {story.avatar}
                    </div>
                  </div>
                  <span className="text-[10px] text-purple-200 max-md:hidden">{story.name}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between px-3 pb-3">
            <p className="px-3 text-xs font-semibold uppercase tracking-widest text-purple-300/60 max-md:hidden">
              {showArchive ? "Архив" : "Сообщения"}
            </p>
            <button onClick={() => setShowArchive(!showArchive)} className="rounded-lg px-2 py-1 text-xs text-purple-300 hover:bg-[#48245e]">
              {showArchive ? "Чаты" : "Архив"}
            </button>
          </div>

          <div className="flex-1 overflow-y-auto px-2">
            {filteredChats.map((chat) => (
              <button
                key={chat.id}
                onClick={() => setActiveId(chat.id)}
                className={`mb-2 flex w-full items-center gap-3 rounded-2xl p-3 text-left ${
                  activeId === chat.id ? "bg-[#48245e]" : "hover:bg-[#2b1937]"
                }`}
              >
                <div className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-purple-500 to-fuchsia-800 text-lg font-bold">
                  {chat.avatar}
                  {chat.online && <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-[#190d24] bg-green-400" />}
                </div>
                <div className="min-w-0 flex-1 max-md:hidden">
                  <p className="font-semibold">{chat.pinned ? "📌 " : ""}{chat.name}</p>
                  <p className="truncate text-xs text-purple-200/60">
                    {chat.messages[chat.messages.length - 1]?.text || (chat.messages.length ? "Вложение" : "Нет сообщений")}
                  </p>
                </div>
              </button>
            ))}
            {filteredChats.length === 0 && <p className="p-3 text-center text-xs text-purple-300">Здесь пока пусто</p>}
          </div>

          <div className={`border-t ${borderColor} p-3`}>
            <button onClick={addContact} className="mb-2 w-full rounded-xl bg-[#48245e] p-2 text-sm text-white hover:bg-purple-700">
              ＋ <span className="max-md:hidden">Новый чат</span>
            </button>
            <button onClick={() => setModal("profile")} className="flex w-full items-center gap-3 rounded-xl p-2 hover:bg-[#2b1937]">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-fuchsia-500 to-purple-800 font-bold">{avatar}</div>
              <div className="text-left max-md:hidden">
                <p className="text-sm font-semibold">Мой профиль</p>
                <p className="text-xs text-purple-300">@{username}</p>
              </div>
              <span className="ml-auto text-purple-300 max-md:hidden">⚙</span>
            </button>
          </div>
        </aside>

        <section className="flex min-w-0 flex-1 flex-col">
          {activeChat ? (
            <>
              <header className={`flex items-center gap-3 border-b ${borderColor} ${panelBg} px-5 py-4`}>
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-purple-500 to-fuchsia-800 font-bold">{activeChat.avatar}</div>
                <div>
                  <h2 className="font-semibold">{activeChat.name}</h2>
                  <p className="text-xs text-purple-300">{activeChat.online ? "В сети" : activeChat.username}</p>
                </div>
                <div className="ml-auto flex gap-3 text-xl text-purple-200">
                  <button title="Поиск сообщений" onClick={() => {
                    const term = window.prompt("Что найти в переписке?");
                    if (term) {
                      const found = activeChat.messages.some((m) => m.text.toLowerCase().includes(term.toLowerCase()));
                      setNotice(found ? "Сообщение с таким текстом есть в переписке." : "Совпадений не найдено.");
                    }
                  }}>⌕</button>
                  <button title="Информация о чате" onClick={() => setModal("chat")}>ⓘ</button>
                </div>
              </header>

              <div ref={messageArea} className="flex flex-1 flex-col gap-3 overflow-y-auto p-6">
                <div className="my-3 text-center">
                  <span className="rounded-full bg-[#291638] px-4 py-2 text-xs text-purple-200">Сегодня</span>
                </div>
                {activeChat.messages.map((item) => (
                  <div key={item.id} className={`flex ${item.mine ? "justify-end" : "justify-start"}`}>
                    <div className={`max-w-[75%] rounded-2xl px-4 py-3 shadow-lg ${
                      item.mine ? "rounded-br-sm bg-gradient-to-br from-purple-600 to-fuchsia-700" : "rounded-bl-sm border border-[#493052] bg-[#291638]"
                    }`}>
                      {item.image && <img src={item.image} alt="Отправленное изображение" className="mb-2 max-h-64 max-w-full rounded-xl object-contain" />}
                      {item.audio && (
                        <div className="min-w-[200px]">
                          <p className="mb-2 text-sm">🎤 Голосовое сообщение</p>
                          <audio controls src={item.audio} className="max-w-full" />
                        </div>
                      )}
                      {item.text && <p className="break-words text-sm">{item.text}</p>}
                      {showTime && <p className="mt-1 text-right text-[10px] text-white/60">{item.time} {item.mine ? "✓✓" : ""}</p>}
                    </div>
                  </div>
                ))}
              </div>

              {notice && (
                <div className="px-4 pb-2 text-center text-sm text-pink-300">
                  {notice}
                  <button onClick={() => setNotice("")} className="ml-2 underline">Закрыть</button>
                </div>
              )}

              {showEmojis && (
                <div className={`mx-4 mb-2 rounded-2xl border ${borderColor} ${cardBg} p-3`}>
                  <div className="grid grid-cols-9 gap-2">
                    {emojis.map((emoji) => (
                      <button key={emoji} onClick={() => setMessage((previous) => previous + emoji)} className="rounded-lg p-1 text-xl hover:bg-[#48245e]">{emoji}</button>
                    ))}
                  </div>
                </div>
              )}

              <div className={`border-t ${borderColor} ${panelBg} p-4`}>
                <div className={`flex items-center gap-2 rounded-2xl border ${borderColor} ${cardBg} p-2`}>
                  <button onClick={() => setShowEmojis((previous) => !previous)} className="px-2 text-xl text-purple-300" title="Смайлики">☺</button>
                  <button onClick={() => fileInput.current?.click()} className="px-2 text-xl text-purple-300" title="Прикрепить изображение">＋</button>
                  <input ref={fileInput} type="file" accept="image/*" onChange={sendImage} className="hidden" />
                  <input
                    value={message}
                    onChange={(event) => setMessage(event.target.value)}
                    onKeyDown={(event) => { if (event.key === "Enter") sendMessage(); }}
                    placeholder="Написать сообщение..."
                    className="min-w-0 flex-1 bg-transparent px-2 py-2 text-sm outline-none placeholder:text-purple-300/50"
                  />
                  <button onClick={() => setModal("gift")} title="Подарки" className="px-2 text-xl text-purple-300">🎁</button>
                  <button onClick={recording ? stopRecording : startRecording} className={`rounded-xl px-3 py-3 font-semibold ${recording ? "bg-red-600 text-white" : "text-purple-300 hover:bg-[#48245e]"}`} title={recording ? "Остановить запись" : "Записать голосовое"}>
                    {recording ? "■" : "🎤"}
                  </button>
                  <button onClick={sendMessage} className="rounded-xl bg-gradient-to-r from-purple-600 to-fuchsia-600 px-5 py-3 font-semibold hover:brightness-110">➤</button>
                </div>
                {recording && <p className="mt-2 text-center text-sm text-pink-300">Идёт запись. Нажми ■, чтобы отправить голосовое.</p>}
              </div>
            </>
          ) : (
            <div className="flex flex-1 items-center justify-center text-purple-300">Выбери чат</div>
          )}
        </section>
      </div>

      {showStories && stories[storyIndex] && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4">
          <div className="relative flex h-[75vh] w-full max-w-md flex-col items-center justify-center overflow-hidden rounded-3xl border border-purple-500/40 bg-gradient-to-br from-[#35134c] via-[#1d0c2d] to-[#100719]">
            <button onClick={() => setShowStories(false)} className="absolute right-5 top-4 z-10 text-2xl text-white">✕</button>
            <div className="absolute left-4 right-4 top-5 flex gap-2">
              {stories.map((story, index) => <div key={story.id} className={`h-1 flex-1 rounded-full ${index === storyIndex ? "bg-white" : "bg-white/30"}`} />)}
            </div>
            <div className={`mb-5 flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br ${stories[storyIndex].color} text-4xl font-bold`}>{stories[storyIndex].avatar}</div>
            <h2 className="text-2xl font-bold">{stories[storyIndex].name}</h2>
            <p className="mt-3 max-w-xs text-center text-sm text-purple-200">{stories[storyIndex].text || (stories[storyIndex].own ? "Это твоя история" : "Здесь будут истории друзей")}</p>
            <div className="absolute bottom-6 flex gap-4">
              <button onClick={() => setStoryIndex((storyIndex + stories.length - 1) % stories.length)} className="rounded-xl bg-[#48245e] px-5 py-3">←</button>
              <button onClick={() => setStoryIndex((storyIndex + 1) % stories.length)} className="rounded-xl bg-gradient-to-r from-purple-600 to-fuchsia-600 px-5 py-3">Далее →</button>
            </div>
          </div>
        </div>
      )}

      {modal && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/75 p-4">
          <div className={`max-h-[85vh] w-full max-w-md overflow-y-auto rounded-3xl border border-purple-500/30 ${panelBg} p-6 shadow-2xl`}>
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-xl font-bold">
                {modal === "profile" ? "Мой профиль" :
                 modal === "chat" ? "Информация о чате" :
                 modal === "settings" ? "Настройки" : "Подарки"}
              </h2>
              <button onClick={() => setModal("")} className="text-2xl text-purple-300">✕</button>
            </div>

            {modal === "profile" && (
              <div className="space-y-4">
                <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-fuchsia-500 to-purple-800 text-3xl font-bold">{avatar}</div>
                <label className="block text-sm text-purple-300">Имя</label>
                <input value={profileName} onChange={(e) => setProfileName(e.target.value)} className={`w-full rounded-xl ${cardBg} p-3 outline-none`} />
                <label className="block text-sm text-purple-300">Username</label>
                <div className="flex items-center rounded-xl bg-[#261532] px-3">
                  <span className="text-purple-300">@</span>
                  <input value={username} onChange={(e) => setUsername(e.target.value.replace(/[^a-zA-Z0-9_]/g, ""))} className="w-full bg-transparent p-3 outline-none" />
                </div>
                <label className="block text-sm text-purple-300">Буква аватарки</label>
                <input value={avatar} maxLength={2} onChange={(e) => setAvatar(e.target.value || "В")} className={`w-full rounded-xl ${cardBg} p-3 outline-none`} />
                <label className="block text-sm text-purple-300">О себе / статус</label>
                <textarea value={about} onChange={(e) => setAbout(e.target.value)} className={`w-full rounded-xl ${cardBg} p-3 outline-none`} rows={3} />
                <p className="text-xs text-purple-300">Дата регистрации: {registrationDate} (демо)</p>
                <button onClick={() => setModal("settings")} className="w-full rounded-xl bg-[#48245e] p-3">⚙ Настройки</button>
                <button onClick={() => setModal("")} className="w-full rounded-xl bg-gradient-to-r from-purple-600 to-fuchsia-600 p-3 font-semibold">Сохранить</button>
              </div>
            )}

            {modal === "chat" && activeChat && (
              <div className="space-y-4">
                <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-purple-500 to-fuchsia-800 text-3xl font-bold">{activeChat.avatar}</div>
                <h3 className="text-center text-xl font-bold">{activeChat.name}</h3>
                <p className="text-center text-sm text-purple-300">{activeChat.username}</p>
                <p className="rounded-xl bg-[#261532] p-3 text-sm">Статус: {activeChat.online ? "В сети" : "Не в сети"}</p>
                <p className="rounded-xl bg-[#261532] p-3 text-sm">Сообщений: {activeChat.messages.length}</p>
                <button onClick={() => {
                  setChats((prev) => prev.map((c) => c.id === activeId ? { ...c, pinned: !c.pinned } : c));
                }} className="w-full rounded-xl bg-[#48245e] p-3">{activeChat.pinned ? "Открепить чат" : "📌 Закрепить чат"}</button>
                <button onClick={() => {
                  setChats((prev) => prev.map((c) => c.id === activeId ? { ...c, archived: !c.archived } : c));
                  setShowArchive(!activeChat.archived);
                  setModal("");
                }} className="w-full rounded-xl bg-[#48245e] p-3">{activeChat.archived ? "Вернуть из архива" : "Переместить в архив"}</button>
                <button onClick={clearChat} className="w-full rounded-xl bg-red-900/70 p-3">Очистить переписку</button>
              </div>
            )}

            {modal === "settings" && (
              <div className="space-y-4">
                <label className="flex items-center justify-between rounded-xl bg-[#261532] p-3">Тёмная тема<input type="checkbox" checked={darkTheme} onChange={(e) => setDarkTheme(e.target.checked)} /></label>
                <label className="flex items-center justify-between rounded-xl bg-[#261532] p-3">Уведомления (демо)<input type="checkbox" checked={notifications} onChange={(e) => setNotifications(e.target.checked)} /></label>
                <label className="flex items-center justify-between rounded-xl bg-[#261532] p-3">Звук сообщений (демо)<input type="checkbox" checked={sound} onChange={(e) => setSound(e.target.checked)} /></label>
                <label className="flex items-center justify-between rounded-xl bg-[#261532] p-3">Показывать время<input type="checkbox" checked={showTime} onChange={(e) => setShowTime(e.target.checked)} /></label>
                <button onClick={resetDemo} className="w-full rounded-xl bg-red-900/70 p-3">Сбросить демо-данные</button>
              </div>
            )}

            {modal === "gift" && (
              <div className="space-y-4 text-center">
                <p className="text-sm text-purple-300">Выбери подарок для демонстрации:</p>
                <div className="grid grid-cols-4 gap-3">
                  {["🎁", "💝", "🌹", "⭐", "🧸", "🎀", "💜", "🌙"].map((item) => (
                    <button key={item} onClick={() => setGift(item)} className={`rounded-xl p-3 text-3xl ${gift === item ? "bg-[#65358a]" : "bg-[#261532]"}`}>{item}</button>
                  ))}
                </div>
                <div className="text-6xl">{gift}</div>
                <button onClick={() => {
                  addMessage({ id: Date.now(), text: `Подарок: ${gift}`, mine: true, time: currentTime() });
                  setModal("");
                }} className="w-full rounded-xl bg-gradient-to-r from-purple-600 to-fuchsia-600 p-3 font-semibold">Отправить подарок</button>
              </div>
            )}
          </div>
        </div>
      )}
    </main>
  );
}

