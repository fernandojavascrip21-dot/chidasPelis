export class MovieModelResponse {
  page: number;
  results: MovieResponse[];

  constructor(opt: MovieModelResponse) {
    this.page = opt.page ?? 0;
    this.results = (opt.results ?? []).map(m => new MovieResponse(m));
  }
}

export class MovieResponse {
  adult: boolean;
  backdrop_path: string;
  genre_ids: number[];
  id: number;
  original_language: OriginalLanguage;
  overview: string;
  popularity: number;
  poster_path: string;
  release_date: string;
  title: string;
  video: boolean;
  vote_average: number;
  vote_count: number;

  // extras para UI
  isFavorite?: boolean;
  genreNames?: string[];

  constructor(opt:MovieResponse) {
    this.adult = opt.adult ?? false;
    this.backdrop_path = opt.backdrop_path ?? '';
    this.genre_ids = opt.genre_ids ?? [];
    this.id = opt.id ?? 0;
    this.original_language = opt.original_language ?? OriginalLanguage.En;
    this.overview = opt.overview ?? '';
    this.popularity = opt.popularity ?? 0;
    this.poster_path = opt.poster_path ?? '';
    this.release_date = opt.release_date ?? '';
    this.title = opt.title ?? '';
    this.video = opt.video ?? false;
    this.vote_average = opt.vote_average ?? 0;
    this.vote_count = opt.vote_count ?? 0;

    this.isFavorite = opt.isFavorite ?? false;
    this.genreNames = opt.genreNames ?? [];
  }
}

export class GenreModel {
  id: number;
  name: string;

  constructor(opt:GenreModel) {
    this.id = opt.id ?? 0;
    this.name = opt.name ?? '';
  }
}

export enum OriginalLanguage {
  En = 'en',
  Zh = 'zh',
}
