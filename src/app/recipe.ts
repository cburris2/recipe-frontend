export interface Recipe {
    id: number;
    title: string;
    description: string;
    imageUrl: string;
    ingredients: string[];
    cookingTime: number;
    prepTime: number;
    servings: number;
    instructions: string;
}
