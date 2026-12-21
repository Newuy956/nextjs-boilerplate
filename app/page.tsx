

"use client";

import { useEffect, useRef, useState } from "react";

type Message = {
  id: number;
  text: string;
  mine: boolean;
  time: string;
  image?: string;
  audio?: string;
  video?: string;
  fileData?: string;
  fileName?: string;
  fileType?: string;
  edited?: boolean;
  pinned?: boolean;
  forwarded?: boolean;
  replyTo?: { id: number; text: string; sender: string };
  reactions?: string[];
};

type Chat = {
  id: number;
  name: string;
  username: string;
  avatar: string;
  online: boolean;
  messages: Message[];
  pinned?: boolean;
  archived?: boolean;
  draft?: string;
};

type Story = {
  id: number;
  name: string;
  avatar: string;
  color: string;
  text?: string;
  own?: boolean;
};

const initialChats: Chat[] = [
  {
    id: 1, name: "Алиса", username: "@alisa",
    avatar: "https://i.pravatar.cc/100?img=47", online: true,
    messages: [
      { id: 1, text: "Привет!! 💜", mine: false, time: "14:20" },
      { id: 2, text: "Привет! Как дела?", mine: true, time: "14:21" },
      { id: 3, text: "Всё хорошо! А у тебя?", mine: false, time: "14:22" },
      { id: 4, text: "Тоже отлично ✨", mine: true, time: "14:23" },
      { id: 5, text: "Ты сегодня идёшь на танцы?", mine: false, time: "14:25" },
      { id: 6, text: "Да, конечно! Уже жду 💃", mine: true, time: "14:26" },
      { id: 7, text: "Тогда увидимся!", mine: false, time: "14:27" },
      { id: 8, text: "До встречи 💜", mine: true, time: "14:28" },
    ],
  },
  {
    id: 2, name: "Вероника", username: "@veronika",
    avatar: "https://i.pravatar.cc/100?img=44", online: false,
    messages: [
      { id: 1, text: "Приветик!", mine: false, time: "13:10" },
      { id: 2, text: "Привет 💕", mine: true, time: "13:12" },
      { id: 3, text: "Что делаешь?", mine: false, time: "13:14" },
      { id: 4, text: "Сижу, занимаюсь своим проектом", mine: true, time: "13:15" },
      { id: 5, text: "Ого! Расскажешь потом?", mine: false, time: "13:17" },
      { id: 6, text: "Конечно! ✨", mine: true, time: "13:18" },
      { id: 7, text: "Увидимся завтра!", mine: false, time: "13:45" },
    ],
  },
  {
    id: 3, name: "Жека", username: "@zheka",
    avatar: "https://i.pravatar.cc/100?img=12", online: true,
    messages: [
      { id: 1, text: "Как твой проект?", mine: false, time: "12:10" },
      { id: 2, text: "Работаю над ним!", mine: true, time: "12:11" },
      { id: 3, text: "Уже много готово?", mine: false, time: "12:13" },
      { id: 4, text: "Да, постепенно добавляю функции", mine: true, time: "12:15" },
      { id: 5, text: "Круто! 💻", mine: false, time: "12:16" },
      { id: 6, text: "Спасибо!", mine: true, time: "12:17" },
    ],
  },
  {
    id: 4, name: "София", username: "@sofia",
    avatar: "https://i.pravatar.cc/100?img=49", online: true,
    messages: [
      { id: 1, text: "Привет! Как настроение?", mine: false, time: "11:20" },
      { id: 2, text: "Замечательное 💜", mine: true, time: "11:22" },
      { id: 3, text: "Это прекрасно!", mine: false, time: "11:23" },
      { id: 4, text: "Чем занимаешься?", mine: false, time: "11:25" },
    ],
  },
  {
    id: 5, name: "Маша", username: "@masha",
    avatar: "https://i.pravatar.cc/100?img=32", online: false,
    messages: [
      { id: 1, text: "Ты видела новую историю?", mine: false, time: "10:05" },
      { id: 2, text: "Дааа, очень красиво!", mine: true, time: "10:08" },
      { id: 3, text: "Спасибо большое 🥰", mine: false, time: "10:10" },
    ],
  },
  {
    id: 6, name: "Аня", username: "@anya",
    avatar: "https://i.pravatar.cc/100?img=25", online: true,
    messages: [
      { id: 1, text: "Доброе утро!", mine: false, time: "09:00" },
      { id: 2, text: "Доброе! ☀️", mine: true, time: "09:02" },
      { id: 3, text: "Хорошего дня!", mine: false, time: "09:04" },
    ],
  },
  {
    id: 7, name: "Катя", username: "@katya",
    avatar: "https://i.pravatar.cc/100?img=45", online: false,
    messages: [
      { id: 1, text: "У меня есть новость!", mine: false, time: "Вчера" },
      { id: 2, text: "Какая? Рассказывай!", mine: true, time: "Вчера" },
      { id: 3, text: "Расскажу при встрече 😊", mine: false, time: "Вчера" },
    ],
  },
  {
    id: 8, name: "Даша", username: "@dasha",
    avatar: "https://i.pravatar.cc/100?img=23", online: true,
    messages: [
      { id: 1, text: "Посмотри, что я нашла!", mine: false, time: "Вчера" },
      { id: 2, text: "Уже смотрю ✨", mine: true, time: "Вчера" },
    ],
  },
  {
    id: 9, name: "Лиза", username: "@liza",
    avatar: "https://i.pravatar.cc/100?img=36", online: false,
    messages: [
      { id: 1, text: "Как прошёл день?", mine: false, time: "Вчера" },
      { id: 2, text: "Очень хорошо 💜", mine: true, time: "Вчера" },
    ],
  },
  {
    id: 10, name: "Полина", username: "@polina",
    avatar: "https://i.pravatar.cc/100?img=48", online: true,
    messages: [
      { id: 1, text: "Привет! 🌙", mine: false, time: "Вчера" },
      { id: 2, text: "Приветик!", mine: true, time: "Вчера" },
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
  "🦋", "🌸", "☁️", "💫", "🌷", "🐱", "🍓", "💌", "🫶",
];

const reactionEmojis = ["💜", "❤️", "😂", "🔥", "😍", "👍"];

const backgrounds = [
  { id: "stars", name: "Звёздное небо", icon: "🌌" },
  { id: "purple", name: "Фиолетовый", icon: "💜" },
  { id: "black", name: "Чёрный", icon: "🖤" },
  { id: "lavender", name: "Лавандовый", icon: "🪻" },
];

function Avatar({
  src,
  name,
  size = "h-12 w-12",
}: {
  src: string;
  name: string;
  size?: string;
}) {
  const [failed, setFailed] = useState(false);

  return (
    <div className={`${size} shrink-0 overflow-hidden rounded-full bg-gradient-to-br from-purple-500 to-fuchsia-800`}>
      {src && !failed ? (
        <img
          src={src}
          alt={name}
          className="h-full w-full object-cover"
          onError={() => setFailed(true)}
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center font-bold text-white">
          {name?.[0] || "?"}
        </div>
      )}
    </div>
  );
}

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
  const [profilePhoto, setProfilePhoto] = useState("");

  const [darkTheme, setDarkTheme] = useState(true);
  const [notifications, setNotifications] = useState(true);
  const [sound, setSound] = useState(true);
  const [showTime, setShowTime] = useState(true);
  const [background, setBackground] = useState("stars");
  const [gift, setGift] = useState("🎁");

  const [editingId, setEditingId] = useState<number | null>(null);
  const [replyTo, setReplyTo] = useState<Message | null>(null);
  const [selectedIds, setSelectedIds] = useState<number[]>([]);
  const [showMessageSearch, setShowMessageSearch] = useState(false);
  const [messageSearchQuery, setMessageSearchQuery] = useState("");
  const [messageSearchIndex, setMessageSearchIndex] = useState(0);

  const fileInput = useRef<HTMLInputElement>(null);
  const profileInput = useRef<HTMLInputElement>(null);
  const attachmentInput = useRef<HTMLInputElement>(null);
  const recorder = useRef<MediaRecorder | null>(null);
  const audioChunks = useRef<Blob[]>([]);
  const messageArea = useRef<HTMLDivElement>(null);
  const loaded = useRef(false);

  const activeChat = chats.find((chat) => chat.id === activeId);

  const messageSearchResults = (activeChat?.messages || []).filter((item) =>
    messageSearchQuery.trim() &&
    item.text.toLowerCase().includes(messageSearchQuery.trim().toLowerCase())
  );

  function goToSearchResult(direction: number) {
    if (!messageSearchResults.length) return;

    const nextIndex =
      (messageSearchIndex + direction + messageSearchResults.length) %
      messageSearchResults.length;

    setMessageSearchIndex(nextIndex);

    const target = messageSearchResults[nextIndex];
    setTimeout(() => {
      document.getElementById(`message-${target.id}`)?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    }, 50);
  }

  function highlightMessageText(text: string, query: string) {
    if (!query.trim()) return text;

    const lowerText = text.toLowerCase();
    const lowerQuery = query.trim().toLowerCase();
    const parts: React.ReactNode[] = [];
    let start = 0;
    let index = lowerText.indexOf(lowerQuery);

    while (index !== -1) {
      if (index > start) {
        parts.push(text.slice(start, index));
      }

      parts.push(
        <mark
          key={`${index}-${parts.length}`}
          className="rounded bg-yellow-300 px-1 text-black"
        >
          {text.slice(index, index + lowerQuery.length)}
        </mark>
      );

      start = index + lowerQuery.length;
      index = lowerText.indexOf(lowerQuery, start);
    }

    if (start < text.length) {
      parts.push(text.slice(start));
    }

    return parts.length ? parts : text;
  }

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
        if (data.profilePhoto) setProfilePhoto(data.profilePhoto);
        if (typeof data.darkTheme === "boolean") setDarkTheme(data.darkTheme);
        if (typeof data.notifications === "boolean") setNotifications(data.notifications);
        if (typeof data.sound === "boolean") setSound(data.sound);
        if (typeof data.showTime === "boolean") setShowTime(data.showTime);
        if (data.background) setBackground(data.background);
      }
    } catch {
      setNotice("Не удалось загрузить сохранённые настройки.");
    }
    loaded.current = true;
  }, []);

  useEffect(() => {
    if (!loaded.current) return;
    try {
      localStorage.setItem("moonly-data", JSON.stringify({
        chats, stories, profileName, username, about, avatar, profilePhoto,
        darkTheme, notifications, sound, showTime, background,
      }));
    } catch {
      setNotice("Память браузера заполнена. Попробуй удалить некоторые вложения.");
    }
  }, [
    chats, stories, profileName, username, about, avatar, profilePhoto,
    darkTheme, notifications, sound, showTime, background,
  ]);

  useEffect(() => {
    messageArea.current?.scrollTo({
      top: messageArea.current.scrollHeight,
      behavior: "smooth",
    });
  }, [activeId, chats]);

  useEffect(() => {
    const chat = chats.find((item) => item.id === activeId);
    setMessage(chat?.draft || "");
  }, [activeId]);

  useEffect(() => {
    setMessageSearchIndex(0);
  }, [messageSearchQuery, activeId]);

  const filteredChats = chats
    .filter((chat) => Boolean(chat.archived) === showArchive)
    .filter((chat) =>
      `${chat.name} ${chat.username}`.toLowerCase().includes(search.toLowerCase())
    )
    .sort((a, b) => Number(Boolean(b.pinned)) - Number(Boolean(a.pinned)));

  const pageBg = darkTheme ? "bg-[#100719] text-white" : "bg-[#f5effa] text-[#241331]";
  const panelBg = darkTheme ? "bg-[#190d24]" : "bg-white";
  const cardBg = darkTheme ? "bg-[#261532]" : "bg-[#f0e5f7]";
  const borderColor = darkTheme ? "border-[#382044]" : "border-purple-200";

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

  function updateMessage(id: number, changes: Partial<Message>) {
    setChats((previous) =>
      previous.map((chat) =>
        chat.id === activeId
          ? {
              ...chat,
              messages: chat.messages.map((item) =>
                item.id === id ? { ...item, ...changes } : item
              ),
            }
          : chat
      )
    );
  }

  function sendMessage() {
    if (!message.trim() || !activeChat) return;

    if (editingId !== null) {
      updateMessage(editingId, {
        text: message.trim(),
        edited: true,
      });
      setEditingId(null);
    } else {
      addMessage({
        id: Date.now(),
        text: message.trim(),
        mine: true,
        time: currentTime(),
        replyTo: replyTo
          ? {
              id: replyTo.id,
              text: replyTo.text || "Вложение",
              sender: replyTo.mine ? "Ты" : activeChat.name,
            }
          : undefined,
      });
      setReplyTo(null);
    }

    setMessage("");
    setShowEmojis(false);
    setChats((previous) =>
      previous.map((chat) =>
        chat.id === activeId ? { ...chat, draft: "" } : chat
      )
    );
  }

  function editMessage(item: Message) {
    if (!item.mine || !item.text) return;
    setMessage(item.text);
    setEditingId(item.id);
    setReplyTo(null);
  }

  function deleteMessage(id: number) {
    if (!window.confirm("Удалить это сообщение из прототипа?")) return;
    setChats((previous) =>
      previous.map((chat) =>
        chat.id === activeId
          ? { ...chat, messages: chat.messages.filter((m) => m.id !== id) }
          : chat
      )
    );
  }

  async function copyMessage(item: Message) {
    if (!item.text) {
      setNotice("В этом сообщении нет текста для копирования.");
      return;
    }
    try {
      await navigator.clipboard.writeText(item.text);
      setNotice("Сообщение скопировано.");
    } catch {
      setNotice("Браузер не разрешил копирование.");
    }
  }

  function forwardMessage(item: Message) {
    const choices = chats.filter((c) => c.id !== activeId);
    const name = window.prompt(
      "Введи точное имя чата, куда переслать:\n" +
      choices.map((c) => c.name).join(", ")
    );
    if (!name) return;

    const target = choices.find(
      (c) => c.name.toLowerCase() === name.trim().toLowerCase()
    );

    if (!target) {
      setNotice("Такой чат не найден.");
      return;
    }

    const forwarded: Message = {
      ...item,
      id: Date.now(),
      mine: true,
      time: currentTime(),
      forwarded: true,
      pinned: false,
      reactions: [],
    };

    setChats((previous) =>
      previous.map((chat) =>
        chat.id === target.id
          ? { ...chat, messages: [...chat.messages, forwarded] }
          : chat
      )
    );
    setNotice(`Сообщение переслано в чат ${target.name}.`);
  }

  function toggleMessagePin(item: Message) {
    updateMessage(item.id, { pinned: !item.pinned });
  }

  function toggleReaction(item: Message, emoji: string) {
    const reactions = item.reactions || [];
    updateMessage(item.id, {
      reactions: reactions.includes(emoji)
        ? reactions.filter((r) => r !== emoji)
        : [...reactions, emoji],
    });
  }

  function toggleSelected(id: number) {
    setSelectedIds((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    );
  }

  function deleteSelected() {
    if (!selectedIds.length) return;
    if (!window.confirm(`Удалить ${selectedIds.length} сообщений?`)) return;

    setChats((previous) =>
      previous.map((chat) =>
        chat.id === activeId
          ? {
              ...chat,
              messages: chat.messages.filter(
                (item) => !selectedIds.includes(item.id)
              ),
            }
          : chat
      )
    );
    setSelectedIds([]);
  }

  function readImage(file: File, callback: (result: string) => void) {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") callback(reader.result);
    };
    reader.readAsDataURL(file);
  }

  function sendAttachments(event: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(event.target.files || []);
    if (!files.length) return;

    files.forEach((file) => {
      if (file.size > 5 * 1024 * 1024) {
        setNotice(`${file.name}: файл больше 5 МБ.`);
        return;
      }

      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result !== "string") return;

        const base = {
          id: Date.now() + Math.floor(Math.random() * 1000000),
          text: "",
          mine: true,
          time: currentTime(),
        };

        if (file.type.startsWith("image/")) {
          addMessage({ ...base, image: reader.result });
        } else if (file.type.startsWith("video/")) {
          addMessage({ ...base, video: reader.result });
        } else {
          addMessage({
            ...base,
            fileData: reader.result,
            fileName: file.name,
            fileType: file.type || "application/octet-stream",
          });
        }
      };
      reader.readAsDataURL(file);
    });

    event.target.value = "";
  }

  function sendImage(event: React.ChangeEvent<HTMLInputElement>) {
    sendAttachments(event);
  }

  function changeProfilePhoto(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setNotice("Выбери изображение.");
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      setNotice("Фотография должна быть не больше 2 МБ.");
      return;
    }
    readImage(file, setProfilePhoto);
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
          const reader = new FileReader();
          reader.onload = () => {
            if (typeof reader.result === "string") {
              addMessage({
                id: Date.now(),
                text: "Голосовое сообщение",
                mine: true,
                time: currentTime(),
                audio: reader.result,
              });
            }
          };
          reader.readAsDataURL(blob);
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
      avatar: `https://i.pravatar.cc/100?u=${newId}`,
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
    setProfilePhoto("");
    setDarkTheme(true);
    setNotifications(true);
    setSound(true);
    setShowTime(true);
    setBackground("stars");
    setSearch("");
    setShowArchive(false);
    setSelectedIds([]);
    setReplyTo(null);
    setEditingId(null);
    setMessage("");
    setShowMessageSearch(false);
    setMessageSearchQuery("");
    setMessageSearchIndex(0);
    setModal("");
    localStorage.removeItem("moonly-data");
  }

  function chatBackground() {
    if (!darkTheme) return { background: "#f5effa" };
    if (background === "black") return { background: "#080808" };
    if (background === "purple") return { background: "#241331" };
    if (background === "lavender") {
      return { background: "linear-gradient(135deg,#38234f,#241331,#49305d)" };
    }
    return {
      backgroundColor: "#100719",
      backgroundImage: `
        radial-gradient(2px 2px at 20px 30px,#fff 98%,transparent),
        radial-gradient(2px 2px at 90px 70px,#d9b8ff 98%,transparent),
        radial-gradient(1.5px 1.5px at 150px 20px,#fff 98%,transparent),
        radial-gradient(2px 2px at 60px 130px,#c99aff 98%,transparent),
        radial-gradient(ellipse at 50% 0%,rgba(111,40,180,.20),transparent 70%)
      `,
      backgroundSize: "170px 150px,230px 190px,200px 170px,260px 220px,100% 100%",
    };
  }

  return (
    <main className={`min-h-screen ${pageBg}`}>
      <div className="mx-auto flex min-h-screen max-w-[1600px]">
        <aside className={`flex w-[300px] shrink-0 flex-col border-r ${borderColor} ${panelBg} max-md:w-[78px]`}>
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
                    <div className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-[#190d24] bg-[#291638] text-lg font-bold">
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
                onClick={() => {
                  setActiveId(chat.id);
                  setSelectedIds([]);
                  setReplyTo(null);
                  setEditingId(null);
                  setShowMessageSearch(false);
                  setMessageSearchQuery("");
                  setMessageSearchIndex(0);
                }}
                className={`mb-2 flex w-full items-center gap-3 rounded-2xl p-3 text-left ${
                  activeId === chat.id ? "bg-[#48245e]" : "hover:bg-[#2b1937]"
                }`}
              >
                <div className="relative">
                  <Avatar src={chat.avatar} name={chat.name} />
                  {chat.online && <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-[#190d24] bg-green-400" />}
                </div>
                <div className="min-w-0 flex-1 max-md:hidden">
                  <p className="font-semibold">{chat.pinned ? "📌 " : ""}{chat.name}</p>
                  <p className="truncate text-xs text-purple-200/60">
                    {chat.draft ? "Черновик: " + chat.draft : chat.messages[chat.messages.length - 1]?.text || (chat.messages.length ? "Вложение" : "Нет сообщений")}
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
              {profilePhoto ? (
                <Avatar src={profilePhoto} name={profileName} size="h-10 w-10" />
              ) : (
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-fuchsia-500 to-purple-800 font-bold">{avatar}</div>
              )}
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
                <Avatar src={activeChat.avatar} name={activeChat.name} size="h-11 w-11" />
                <div>
                  <h2 className="font-semibold">{activeChat.name}</h2>
                  <p className="text-xs text-purple-300">{activeChat.online ? "В сети" : activeChat.username}</p>
                </div>
                <div className="ml-auto flex gap-3 text-xl text-purple-200">
                  <button
                    title="Поиск сообщений"
                    onClick={() => {
                      setShowMessageSearch((previous) => !previous);
                      setMessageSearchQuery("");
                      setMessageSearchIndex(0);
                    }}
                  >
                    ⌕
                  </button>
                  <button title="Информация о чате" onClick={() => setModal("chat")}>ⓘ</button>
                </div>
              </header>

              {showMessageSearch && (
                <div className={`border-b ${borderColor} ${panelBg} p-3`}>
                  <div className="flex items-center gap-2">
                    <span className="text-xl text-purple-300">⌕</span>
                    <input
                      autoFocus
                      value={messageSearchQuery}
                      onChange={(event) => {
                        setMessageSearchQuery(event.target.value);
                        setMessageSearchIndex(0);
                      }}
                      onKeyDown={(event) => {
                        if (event.key === "Enter" && messageSearchResults.length) {
                          goToSearchResult(1);
                        }
                        if (event.key === "Escape") {
                          setShowMessageSearch(false);
                          setMessageSearchQuery("");
                        }
                      }}
                      placeholder="Найти сообщение..."
                      className={`min-w-0 flex-1 rounded-xl ${cardBg} px-3 py-2 text-sm outline-none placeholder:text-purple-300/50 focus:ring-1 focus:ring-purple-400`}
                    />
                    <span className="whitespace-nowrap text-xs text-purple-300">
                      {messageSearchQuery.trim()
                        ? `${messageSearchResults.length ? messageSearchIndex + 1 : 0} / ${messageSearchResults.length}`
                        : "Поиск"}
                    </span>
                    <button
                      disabled={!messageSearchResults.length}
                      onClick={() => goToSearchResult(-1)}
                      className="rounded-lg px-2 py-2 text-purple-200 hover:bg-[#48245e] disabled:opacity-30"
                      title="Предыдущий результат"
                    >
                      ↑
                    </button>
                    <button
                      disabled={!messageSearchResults.length}
                      onClick={() => goToSearchResult(1)}
                      className="rounded-lg px-2 py-2 text-purple-200 hover:bg-[#48245e] disabled:opacity-30"
                      title="Следующий результат"
                    >
                      ↓
                    </button>
                    <button
                      onClick={() => {
                        setShowMessageSearch(false);
                        setMessageSearchQuery("");
                        setMessageSearchIndex(0);
                      }}
                      className="rounded-lg px-2 py-2 text-purple-300 hover:bg-[#48245e]"
                      title="Закрыть поиск"
                    >
                      ✕
                    </button>
                  </div>
                  {messageSearchQuery.trim() && messageSearchResults.length === 0 && (
                    <p className="mt-2 pl-8 text-xs text-pink-300">
                      Совпадений не найдено.
                    </p>
                  )}
                </div>
              )}

              <div
                ref={messageArea}
                className="flex flex-1 flex-col gap-3 overflow-y-auto p-6"
                style={chatBackground()}
              >
                <div className="my-3 text-center">
                  <span className="rounded-full bg-[#291638]/90 px-4 py-2 text-xs text-purple-200">Сегодня</span>
                </div>

                {activeChat.messages.some((m) => m.pinned) && (
                  <div className="sticky top-0 z-10 rounded-xl border border-yellow-300/30 bg-[#39274b]/95 p-3 text-sm">
                    <p className="mb-1 text-xs text-yellow-200">📌 Закреплённые сообщения</p>
                    {activeChat.messages.filter((m) => m.pinned).map((m) => (
                      <button
                        key={m.id}
                        onClick={() => document.getElementById(`message-${m.id}`)?.scrollIntoView({ behavior: "smooth", block: "center" })}
                        className="block w-full truncate text-left"
                      >
                        {m.text || "Вложение"}
                      </button>
                    ))}
                  </div>
                )}

                {selectedIds.length > 0 && (
                  <div className="sticky top-0 z-20 flex items-center gap-3 rounded-xl bg-[#48245e] p-3 shadow-lg">
                    <span className="text-sm">Выбрано: {selectedIds.length}</span>
                    <button onClick={deleteSelected} className="rounded-lg bg-red-700 px-3 py-1 text-sm">Удалить</button>
                    <button onClick={() => setSelectedIds([])} className="ml-auto text-sm">Отмена</button>
                  </div>
                )}

                {activeChat.messages.map((item) => {
                  const isSearchMatch =
                    messageSearchQuery.trim() &&
                    item.text.toLowerCase().includes(messageSearchQuery.trim().toLowerCase());

                  return (
                    <div
                      id={`message-${item.id}`}
                      key={item.id}
                      className={`flex ${item.mine ? "justify-end" : "justify-start"}`}
                    >
                      <div className="max-w-[85%]">
                        <div className={`rounded-2xl px-4 py-3 shadow-lg ${
                          selectedIds.includes(item.id) ? "ring-2 ring-yellow-300" : ""
                        } ${
                          isSearchMatch ? "ring-2 ring-yellow-300/80" : ""
                        } ${
                          item.mine
                            ? "rounded-br-sm bg-gradient-to-br from-purple-600 to-fuchsia-700"
                            : "rounded-bl-sm border border-[#493052] bg-[#291638]/95"
                        }`}>
                          {item.forwarded && <p className="mb-1 text-xs text-white/60">↗ Пересланное сообщение</p>}

                          {item.replyTo && (
                            <div className="mb-2 rounded-lg border-l-2 border-fuchsia-300 bg-black/20 p-2 text-xs">
                              <p className="font-bold">{item.replyTo.sender}</p>
                              <p className="truncate">{item.replyTo.text}</p>
                            </div>
                          )}

                          {item.image && (
                            <img src={item.image} alt="Отправленное изображение" className="mb-2 max-h-64 max-w-full rounded-xl object-contain" />
                          )}

                          {item.video && (
                            <video src={item.video} controls className="mb-2 max-h-64 max-w-full rounded-xl" />
                          )}

                          {item.fileData && (
                            <a
                              href={item.fileData}
                              download={item.fileName}
                              className="mb-2 block rounded-xl bg-black/20 p-3 text-sm underline"
                            >
                              📎 {item.fileName}
                            </a>
                          )}

                          {item.audio && (
                            <div className="min-w-[200px]">
                              <p className="mb-2 text-sm">🎤 Голосовое сообщение</p>
                              <audio controls src={item.audio} className="max-w-full" />
                            </div>
                          )}

                          {item.text && (
                            <p className="break-words text-sm">
                              {highlightMessageText(item.text, messageSearchQuery)}
                            </p>
                          )}

                          {item.edited && <span className="text-[10px] text-white/50">изменено</span>}
                          {item.pinned && <p className="mt-1 text-xs text-yellow-200">📌 Закреплено</p>}

                          {item.reactions && item.reactions.length > 0 && (
                            <div className="mt-2 flex flex-wrap gap-1">
                              {item.reactions.map((emoji, index) => (
                                <button
                                  key={`${emoji}-${index}`}
                                  onClick={() => toggleReaction(item, emoji)}
                                  className="rounded-full bg-black/20 px-2 py-1 text-sm"
                                >
                                  {emoji}
                                </button>
                              ))}
                            </div>
                          )}

                          {showTime && (
                            <p className="mt-1 text-right text-[10px] text-white/60">
                              {item.time} {item.mine ? "✓✓" : ""}
                            </p>
                          )}
                        </div>

                        <div className={`mt-1 flex flex-wrap gap-2 text-xs text-purple-200 ${item.mine ? "justify-end" : "justify-start"}`}>
                          <button onClick={() => {
                            setReplyTo(item);
                            setEditingId(null);
                          }} title="Ответить">↩</button>
                          <button onClick={() => toggleMessagePin(item)} title="Закрепить">📌</button>
                          <button onClick={() => copyMessage(item)} title="Копировать">📋</button>
                          <button onClick={() => forwardMessage(item)} title="Переслать">↗</button>
                          <button onClick={() => toggleSelected(item.id)} title="Выбрать">☑</button>
                          {item.mine && item.text && (
                            <button onClick={() => editMessage(item)} title="Редактировать">✏️</button>
                          )}
                          <button onClick={() => deleteMessage(item.id)} title="Удалить">🗑</button>
                          {reactionEmojis.map((emoji) => (
                            <button key={emoji} onClick={() => toggleReaction(item, emoji)}>{emoji}</button>
                          ))}
                        </div>
                      </div>
                    </div>
                  );
                })}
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
                {replyTo && (
                  <div className="mb-2 flex items-center justify-between rounded-xl bg-[#48245e] p-3 text-sm">
                    <span className="truncate">↩ Ответ: {replyTo.text || "Вложение"}</span>
                    <button onClick={() => setReplyTo(null)}>✕</button>
                  </div>
                )}

                {editingId !== null && (
                  <div className="mb-2 flex items-center justify-between rounded-xl bg-[#48245e] p-3 text-sm">
                    <span>✏️ Редактирование сообщения</span>
                    <button onClick={() => {
                      setEditingId(null);
                      setMessage("");
                    }}>Отмена</button>
                  </div>
                )}

                {message.trim() && (
                  <div className="mb-2 text-right text-[11px] text-purple-300">
                    Черновик сохраняется автоматически
                  </div>
                )}

                <div className={`flex items-center gap-2 rounded-2xl border ${borderColor} ${cardBg} p-2`}>
                  <button onClick={() => setShowEmojis((previous) => !previous)} className="px-2 text-xl text-purple-300" title="Смайлики">☺</button>

                  <button onClick={() => attachmentInput.current?.click()} className="px-2 text-xl text-purple-300" title="Фото, видео или файл">📎</button>
                  <input
                    ref={attachmentInput}
                    type="file"
                    accept="image/*,video/*,.pdf,.txt,.doc,.docx,.zip"
                    multiple
                    onChange={sendAttachments}
                    className="hidden"
                  />

                  <input
                    ref={fileInput}
                    type="file"
                    accept="image/*"
                    onChange={sendImage}
                    className="hidden"
                  />

                  <input
                    value={message}
                    onChange={(event) => {
                      const value = event.target.value;
                      setMessage(value);
                      setChats((previous) =>
                        previous.map((chat) =>
                          chat.id === activeId ? { ...chat, draft: value } : chat
                        )
                      );
                    }}
                    onKeyDown={(event) => {
                      if (event.key === "Enter" && !event.shiftKey) {
                        event.preventDefault();
                        sendMessage();
                      }
                    }}
                    placeholder="Написать сообщение..."
                    className="min-w-0 flex-1 bg-transparent px-2 py-2 text-sm outline-none placeholder:text-purple-300/50"
                  />

                  <button onClick={() => setModal("gift")} title="Подарки" className="px-2 text-xl text-purple-300">🎁</button>

                  <button
                    onClick={recording ? stopRecording : startRecording}
                    className={`rounded-xl px-3 py-3 font-semibold ${recording ? "bg-red-600 text-white" : "text-purple-300 hover:bg-[#48245e]"}`}
                    title={recording ? "Остановить запись" : "Записать голосовое"}
                  >
                    {recording ? "■" : "🎤"}
                  </button>

                  <button onClick={sendMessage} className="rounded-xl bg-gradient-to-r from-purple-600 to-fuchsia-600 px-5 py-3 font-semibold hover:brightness-110">
                    {editingId !== null ? "✓" : "➤"}
                  </button>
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
                <button onClick={() => profileInput.current?.click()} className="mx-auto block">
                  {profilePhoto ? (
                    <Avatar src={profilePhoto} name={profileName} size="h-24 w-24" />
                  ) : (
                    <div className="flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-fuchsia-500 to-purple-800 text-3xl font-bold">{avatar}</div>
                  )}
                  <span className="mt-2 block text-xs text-purple-300">Изменить фотографию</span>
                </button>
                <input ref={profileInput} type="file" accept="image/*" onChange={changeProfilePhoto} className="hidden" />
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
                <p className="text-xs text-purple-300">Дата регистрации: 20 декабря 2026 (демо)</p>
                <button onClick={() => setModal("settings")} className="w-full rounded-xl bg-[#48245e] p-3">⚙ Настройки</button>
                <button onClick={() => setModal("")} className="w-full rounded-xl bg-gradient-to-r from-purple-600 to-fuchsia-600 p-3 font-semibold">Сохранить</button>
              </div>
            )}

            {modal === "chat" && activeChat && (
              <div className="space-y-4">
                <div className="mx-auto flex justify-center">
                  <Avatar src={activeChat.avatar} name={activeChat.name} size="h-20 w-20" />
                </div>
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

                <div>
                  <p className="mb-3 text-sm font-semibold text-purple-300">Фон переписки</p>
                  <div className="grid grid-cols-2 gap-2">
                    {backgrounds.map((item) => (
                      <button
                        key={item.id}
                        onClick={() => setBackground(item.id)}
                        className={`rounded-xl border p-3 text-left ${background === item.id ? "border-fuchsia-400 bg-[#48245e]" : "border-[#493052] bg-[#261532]"}`}
                      >
                        <span className="mr-2 text-xl">{item.icon}</span>
                        <span className="text-sm">{item.name}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <button onClick={resetDemo} className="w-full rounded-xl bg-red-900/70 p-3">Сбросить демо-данные</button>
              </div>
            )}

            {modal === "gift" && (
              <div className="space-y-4 text-center">
                <p className="text-sm text-purple-300">Выбери подарок для демонстрации:</p>
                <div className="grid grid-cols-4 gap-3">
                  {["🎁", "💝", "🌹", "⭐", "🧸", "🎀", "💜", "🌙", "🦋", "🍓", "💐", "💎"].map((item) => (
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
