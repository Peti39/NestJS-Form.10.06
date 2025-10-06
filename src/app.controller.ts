import { Body,Controller, Get, Post, Render } from '@nestjs/common';
import { AppService } from './app.service';
import { CreateVideoGameDto } from './videogame.dto';
//import { error } from 'console';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  @Render('index')
  getHello() {
    return { games: this.appService.getGames() };
  }

  @Get('newGame')
  @Render('newGameForm')
  newGameForm(){
    return {
      errors : [],
      game : {name : "", price : "", rating : ""}
    }
  }

  @Post('newGame')
  @Render('newGameForm')
  newGame(@Body() newGameDto : CreateVideoGameDto){
    const errors : string[] = [];
    if(!newGameDto.name){
      errors.push("Name is required")
    }else if(newGameDto.name.trim() == ""){
      errors.push("Name cannot be empty")
    }

    return {errors, game : newGameDto}
  }
}
