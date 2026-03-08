export interface Message {
  id: string;
  userId: string;
  username: string;
  text: string;
  timestamp: string;
  room: string;
}

export interface User {
  id: string;
  username: string;
  bgClass: string;
  initials: string;
}
