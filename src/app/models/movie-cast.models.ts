export class MovieCastModel {
  id: number;
  name: string;
  character: string;
  profilePath: string;

  constructor(data: any) {
    this.id = data.id;
    this.name = data.name;
    this.character = data.character;
    this.profilePath = data.profile_path;
  }
}
