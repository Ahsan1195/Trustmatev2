export class CreateReviewDto {
    rating!: number;
    title?: string;
    body!: string;
    businessId!: string;
    photos?: string[];
}

export class UpdateReviewDto {
    rating?: number;
    title?: string;
    body?: string;
    photos?: string[];
}
