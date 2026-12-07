export interface PeliculaTMDB {
    id: number;
    title: string;
    overview: string;
    poster_path: string | null;
    release_date: string;
    genre_ids: number[];
    vote_average: number;
}