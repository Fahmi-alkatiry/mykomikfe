export interface Manga {
  id: number;
  manga_id: string;
  title: string;
  alternative_title?: string;
  description?: string;
  cover_image_url?: string;
  cover_portrait_url?: string;
  release_year?: string;
  status: number;
  view_count: number;
  user_rate: number;
  is_recommended: boolean;
  format?: string;
  type?: string;
  genres: Genre[];
}

export interface Genre {
  id: number;
  name: string;
}

export interface Chapter {
  id: number;
  chapter_id: string;
  chapter_number: number;
  chapter_title?: string;
  view_count: number;
  release_date: string;
  manga_id: string;
}

export interface ChapterImage {
  id: number;
  image_url: string;
  chapter_id: string;
}

// Response dari API
export interface ApiResponse<T> {
  retcode: number;
  message: string;
  data: T;
}
