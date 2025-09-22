export interface Pet {
  id?: number | string;
  name: string;
  breed?: string;
  birthday?: string; 
  color?: string;
  favFood?: string;
  favActivity?: string;
  photo?: string;         
  gender?: string;
  spayed?: string;
  weight?: string;
}

export interface Profile {
  id?: number | string;
  fullName: string;
  phone?: string;
  address?: string;
  photo?:string;
}

export interface User {
  id?: number | string;
  username?: string;
  email?: string;
  token?: string;
  profile?: Profile | null;
  pets?: Pet[] | null;
}
