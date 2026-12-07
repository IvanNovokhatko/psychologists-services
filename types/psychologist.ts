export interface Psychologist {
    id?: string | undefined;
    about: string;
    avatar_url: string;
    experience: string;
    initial_consultation: string;
    license: string;
    name: string;
    price_per_hour: number;
    rating: number;
    reviews: Review[];
    specialization: string;
}

interface Review {
    comment: string;
    rating: number;
    reviewer: string;
}