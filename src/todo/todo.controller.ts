import { Body, Controller, Delete, Get, NotFoundException, Param, ParseIntPipe, Post, Put, Query, Req, Res, UseInterceptors } from '@nestjs/common';
import { Request, Response } from 'express';
import { Todo } from './entities/todo.entity';
import { count } from 'rxjs';
import { GetPaginatedTodoDto } from './dto/get-paginated-todo.dto';
import { AddTodoDto } from './dto/add-todo.dto';
import { TodoService } from './todo.service';
import { UpperAndFusionPipe } from 'src/pipes/upper-and-fusion/upper-and-fusion.pipe';
import { DurationInterceptor } from 'src/interceptors/duration/duration.interceptor';


//@UseInterceptors(DurationInterceptor)
@Controller('todo')
export class TodoController {

    constructor(private todoService: TodoService){}    
    @Get('V2')
    getTodosV2(
        @Req() request: Request,
        @Res() response: Response
    ){
        console.log('Recuperer la liste des todos');
        console.log(response);
        response.status(205);
        response.json({
            contenu: `Je suis une reponse générée à partir de l'objet Response de express`
        });
    }

    @Get()
    getTodos(
        @Query() mesQueryParams: GetPaginatedTodoDto
    ):Todo[]{
        //console.log(mesQueryParams instanceof GetPaginatedTodoDto);
        return this.todoService.getTodos();
    }


    @Get('/:id')
    getTodoById(
        @Param('id', ParseIntPipe) id
    ): Todo{
        return this.todoService.getTodoById(id);
    }

    @Post()
    addTodos(
        @Body() newTodo: AddTodoDto
    ): Todo{
        //console.log(newTodo);
        return this.todoService.addTodo(newTodo);
        
    }

    @Delete(':id')
    deleteTodo(
        @Param('id', ParseIntPipe) id
    ){
        //console.log(typeof id);
        return this.todoService.deleteTodo(id);
    }

    @Put(':id')
    modifierTodo(
        @Param('id', ParseIntPipe) id,
        @Body() newTodo: Partial<AddTodoDto>
    ){
        // console.log('Modifier l un des todos de la liste des todos');
        // console.log(id, todo);
        // return 'Update TODO';
        return this.todoService.updateTodo(id, newTodo);
        
    }

    @Post('pipe')
    testPipe(
        //@Body(UpperAndFusionPipe) data,
        @Body() data,
        @Param('data', UpperAndFusionPipe) paramData
    ){
        return data;
    }
}
