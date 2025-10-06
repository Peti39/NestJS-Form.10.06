import { Res,Body,Controller, Get, Post, Render, HttpStatus } from '@nestjs/common';
import { AppService } from './app.service';
import { CreateVideoGameDto } from './videogame.dto';
import { VideoGame } from './model';
import type { Response } from 'express';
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
  newGame(@Body() newGameDto : CreateVideoGameDto, @Res() response : Response  ){
    const errors : string[] = [];
    if(!newGameDto.name){
      errors.push("Name is required")
    }else if(newGameDto.name.trim() == ""){
      errors.push("Name cannot be empty")
    }
    const price = parseFloat(newGameDto.price)
    if(isNaN(price) ){
      errors.push('Price must be a number')
    }else if(price < 0){
      errors.push('Price must be positive')
    }

    const rating = parseFloat(newGameDto.rating)
    if(isNaN(rating) ){
      errors.push('Rating must be a number')
    }else if(rating < 1 || rating > 5){
      errors.push('Rating is out of bounds (1 to 5)')
    }

    if(errors.length == 0){
      const gamme : VideoGame = {
        name : newGameDto.name,
        price,
        rating
      }
      this.appService.addGames(gamme)
      response.redirect("/")
    }else{
      response.status(HttpStatus.BAD_REQUEST).render("newGameForm", {errors, game : newGameDto})
    
    }
  }

  
}
