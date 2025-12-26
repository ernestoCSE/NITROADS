
export interface Project {
  id: string;
  title: string;
  category: string;
  imageUrl: string;
}

export interface Message {
  role: 'user' | 'model';
  text: string;
}

export interface Service {
  title: string;
  description: string;
  icon: string;
}
