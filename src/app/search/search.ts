import { Component } from '@angular/core';
import { RecipeCard } from "../recipe-card/recipe-card";
import { Recipe } from '../recipe';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-search',
  imports: [RecipeCard, CommonModule],
  template: `
    <div class="input-group mb-3">
      <input class="form-control" type="text" placeholder="Search recipes..." />
      <button class="btn btn-primary" type="button">Search</button>
    </div>
    <div class="row">
      <app-recipe-card *ngFor="let recipe of recipes" [recipe]="recipe"></app-recipe-card>
    </div>
    <!-- add grid, list view toggle -->
  `,
  styleUrl: './search.css'
})
export class Search {
  recipes: Recipe[] = [
    {
      id: 1,
      title: 'Spaghetti Carbonara',
      description: 'A classic Italian pasta dish made with eggs, cheese, pancetta, and pepper.',
      imageUrl: '/assets/Spaghetti_Carbonara.png',
      ingredients: ['spaghetti', 'eggs', 'parmesan cheese', 'pancetta', 'black pepper'],
      cookingTime: 20,
      prepTime: 10,
      servings: 2,
      instructions: 'Cook spaghetti. In a bowl, mix eggs and cheese. Fry pancetta. Combine all with pepper.'
    },
    {
      id: 2,
      title: 'Chicken Alfredo',
      description: 'A creamy pasta dish made with chicken, fettuccine, and parmesan cheese.',
      imageUrl: '/assets/Chicken_Alfredo.png',
      ingredients: ['fettuccine', 'chicken breast', 'heavy cream', 'parmesan cheese', 'garlic'],
      cookingTime: 25,
      prepTime: 15,
      servings: 4,
      instructions: 'Cook fettuccine. In a pan, cook chicken. Add garlic and cream. Combine all with cheese.'
    },
    {
      id: 3,
      title: 'Vegetable Stir Fry',
      description: 'A quick and easy stir fry with mixed vegetables and tofu.',
      imageUrl: '/assets/Veggie_Stir_Fry.png',
      ingredients: ['mixed vegetables', 'tofu', 'soy sauce', 'ginger', 'garlic'],
      cookingTime: 15,
      prepTime: 10,
      servings: 2,
      instructions: 'Stir fry vegetables and tofu. Add soy sauce, ginger, and garlic. Serve hot.'
    },
    {
      id: 4,
      title: 'Beef Tacos',
      description: 'Delicious tacos made with seasoned beef, fresh vegetables, and cheese.',
      imageUrl: '/assets/Beef_Tacos.png',
      ingredients: ['ground beef', 'taco shells', 'lettuce', 'tomato', 'cheese'],
      cookingTime: 30,
      prepTime: 15,
      servings: 4,
      instructions: 'Cook beef. Assemble tacos with beef and toppings. Serve with salsa.'
    },
    {
      id: 5,
      title: 'Caprese Salad',
      description: 'A fresh salad made with tomatoes, mozzarella cheese, basil, and olive oil.',
      imageUrl: '/assets/Caprese_Salad.png',
      ingredients: ['tomatoes', 'mozzarella cheese', 'basil', 'olive oil', 'balsamic vinegar'],
      cookingTime: 10,
      prepTime: 5,
      servings: 2,
      instructions: 'Slice tomatoes and mozzarella. Layer with basil. Drizzle with olive oil and balsamic vinegar.'
    }
  ];
}
