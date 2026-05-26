import { MovieCastModel } from "./movie-cast.models";

export class MovieDetailModel {
  id: number;
  title: string;
  overview: string;
  posterPath: string;
  backdropPath: string;
  releaseDate: string;
  voteAverage: number;
  runtime: number;

  genres: string[];
  cast: MovieCastModel[];

  constructor(data: any) {
    this.id = data.id;
    this.title = data.title;
    this.overview = data.overview;
    this.posterPath = data.poster_path;
    this.backdropPath = data.backdrop_path;
    this.releaseDate = data.release_date;
    this.voteAverage = data.vote_average;
    this.runtime = data.runtime;

    this.genres = data.genres?.map((g: any) => g.name) || [];
    this.cast = data.credits?.cast
      ?.filter((c: any) => c?.order <= 8)
      ?.map((c: any) => new MovieCastModel(c)) || [];
  }
}
