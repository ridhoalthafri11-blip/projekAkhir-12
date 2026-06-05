const GUESTBOOK_KEY = "portfolio_guestbook";

export const getGuestbookMessages = () => {
  const data = localStorage.getItem(GUESTBOOK_KEY);
  return data ? JSON.parse(data) : [];
};

export const saveGuestbookMessage = (message) => {
  const messages = getGuestbookMessages();
  const newMessage = {
    id: Date.now(),
    name: message.name,
    message: message.message,
    date: new Date().toLocaleDateString("id-ID", {
      year: "numeric",
      month: "long",
      day: "numeric"
    })
  };
  messages.push(newMessage);
  localStorage.setItem(GUESTBOOK_KEY, JSON.stringify(messages));
  return newMessage;
};
