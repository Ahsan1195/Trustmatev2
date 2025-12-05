export class CreateBusinessDto {
    name!: string;
    slug!: string;
    description?: string;
    address?: string;
    website?: string;
    categories!: string[];
}

export class UpdateBusinessDto {
    name?: string;
    description?: string;
    address?: string;
    website?: string;
    categories?: string[];
}
