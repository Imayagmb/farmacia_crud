import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Put,
  UseGuards,
} from '@nestjs/common';
import { ProdutoService } from '../services/produto.service';
import { Produto } from '../entities/produto.entity';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../auth/guard/jwt-auth.guard';

@ApiTags('Produtos')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
@Controller('/produtos')
export class ProdutoController {
  constructor(private readonly produtoService: ProdutoService) {}

  @Get()
  findAll() {
    return this.produtoService.findAll();
  }

  @Get('/preco/asc')
  findAllByPrecoAsc() {
    return this.produtoService.findAllByPrecoAsc();
  }

  @Get('/preco/desc')
  findAllByPrecoDesc() {
    return this.produtoService.findAllByPrecoDesc();
  }

  @Get('/nome/:nome')
  findByNome(@Param('nome') nome: string) {
    return this.produtoService.findByNome(nome);
  }

  @Get('/:id')
  findById(@Param('id', ParseIntPipe) id: number) {
    return this.produtoService.findById(id);
  }

  @Post()
  create(@Body() produto: Produto) {
    return this.produtoService.create(produto);
  }

  @Put()
  update(@Body() produto: Produto) {
    return this.produtoService.update(produto);
  }

  @Delete('/:id')
  delete(@Param('id') id: number) {
    return this.produtoService.delete(id);
  }
}
