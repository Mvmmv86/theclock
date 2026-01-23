// Tipos para o formulário de contato
export interface ContactFormData {
  name: string;
  email: string;
  message: string;
  acceptTerms: boolean;
}

// Tipos para os serviços
export interface Service {
  id: string;
  title: string;
  description: string;
  image?: string;
}

// Tipos para a galeria
export interface GalleryItem {
  id: string;
  title: string;
  image: string;
  category?: string;
}

// Tipos para navegação
export interface NavItem {
  label: string;
  href: string;
}

// Tipos para estatísticas
export interface Stat {
  value: string;
  label: string;
}
