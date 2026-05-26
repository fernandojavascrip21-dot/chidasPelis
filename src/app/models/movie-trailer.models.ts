export class MovieTrailerResponse {
  id: number;
  results: MovieTrailerResult[];

  constructor(opt: MovieTrailerResponse) {
    this.id = opt.id;
    this.results = opt.results?.map((item) => new MovieTrailerResult(item));
  }
}

export class MovieTrailerResult {
  iso_639_1: string;
  iso_3166_1: string;
  name: string;
  key: string;
  site: string;
  size: number;
  type: string;
  official: boolean;
  published_at: string;
  id: string;

  constructor(opt: MovieTrailerResult) {
    this.iso_639_1 = opt.iso_639_1;
    this.iso_3166_1 = opt.iso_3166_1;
    this.name = opt.name;
    this.key = opt.key;
    this.site = opt.site;
    this.size = opt.size;
    this.type = opt.type;
    this.official = opt.official;
    this.published_at = opt.published_at;
    this.id = opt.id;
  }

  get youtubeEmbedUrl(): string {
    return `https://www.youtube.com/embed/${this.key}`;
  }
}
