export interface StrapiMedia {
  id: number;
  name: string;
  url: string;
  alternativeText?: string | null;
}

export interface Product {
  id: number;
  documentId: string;
  name: string;
  description?: string;
  price?: number;
  profile_picture?: StrapiMedia | null;
  gallery?: StrapiMedia[];
}

export interface StrapiResponse<T> {
  data: T[];
  meta: unknown;
}
