import { Injectable } from '@nestjs/common';
import { VideoGame } from './model';

@Injectable()
export class AppService {
  private games: VideoGame[] = [
  {
    "name": "The Legend of Zelda: Breath of the Wild",
    "price": 59.99,
    "rating": 5
  },
  {
    "name": "Cyberpunk 2077",
    "price": 39.99,
    "rating": 4
  },
  {
    "name": "Minecraft",
    "price": 26.95,
    "rating": 5
  },
  {
    "name": "Red Dead Redemption 2",
    "price": 49.99,
    "rating": 5
  },
  {
    "name": "Fortnite",
    "price": 0.00,
    "rating": 4
  },
  {
    "name": "Call of Duty: Modern Warfare II",
    "price": 69.99,
    "rating": 4
  },
  {
    "name": "The Witcher 3: Wild Hunt",
    "price": 29.99,
    "rating": 5
  },
  {
    "name": "Overwatch 2",
    "price": 0.00,
    "rating": 4
  },
  {
    "name": "Super Mario Odyssey",
    "price": 49.99,
    "rating": 5
  },
  {
    "name": "Hades",
    "price": 24.99,
    "rating": 4
  }
];
  getHello(): string {
    return 'Hello World!';
  }

  getGames(){
    return this.games
  }

  addGames(game : VideoGame){
    this.games.push(game)
  }
}
