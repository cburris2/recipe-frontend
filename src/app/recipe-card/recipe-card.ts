import { Component, Input } from '@angular/core';
import { Recipe } from '../recipe';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-recipe-card',
  imports: [],
  template: `

<!-- <div class="card" style="width: 18rem;">
  <img src="..." class="card-img-top" alt="...">
  <div class="card-body">
    <h5 class="card-title">Card title</h5>
    <p class="card-text">Some quick example text to build on the card title and make up the bulk of the card's content.</p>
    <a href="#" class="btn btn-primary">Go somewhere</a>
  </div>
</div> -->


    <div class="card m-3">
      <img class="card-img-top" [src]="recipe.imageUrl" alt="{{ recipe.title }}" />
      <div class="card-body">
        <h5 class="card-title">{{ recipe.title }}</h5>
        <p class="lead">{{ recipe.description }}</p>
        <ul>
          <li *ngFor="let ingredient of recipe.ingredients">{{ ingredient }}</li>
        </ul>
        <p>Cooking time: {{ recipe.cookingTime }} minutes</p>
        <p>Prep time: {{ recipe.prepTime }} minutes</p>
        <p>Servings: {{ recipe.servings }}</p>
        <section>
          <button class="btn btn-primary">View Recipe</button>
        </section>
      </div>
    </div>
  `,
  styleUrl: './recipe-card.css'
})
export class RecipeCard {
@Input() recipe!: Recipe;
}
