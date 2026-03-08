
export interface Product {
  id: string;
  name: string;
  category: string;
  description: string;
  image: string;
  tags: string[];
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  image: string;
}

export interface NavItem {
  label: string;
  href: string;
}
