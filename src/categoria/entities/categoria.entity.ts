import { Transform } from 'class-transformer';
import { IsNotEmpty, Length } from 'class-validator';
import { Produto } from '../../produto/entities/produto.entity';
import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';

@Entity('tb_categorias')
export class Categoria {
  @PrimaryGeneratedColumn()
  @ApiProperty()
  id: number;

  @Column({ length: 60, nullable: false })
  @Length(2, 60, {
    message: 'Nome da categoria deve ter entre 3 a 60 caracteres',
  })
  @IsNotEmpty({ message: 'Nome da categoria é obrigatório' })
  @Transform((param) => param.value.trim())
  @ApiProperty()
  nome: string;

  @Column({ length: 255, nullable: false })
  @IsNotEmpty({ message: 'Descrição é obrigatória' })
  @ApiProperty()
  descricao: string;

@ApiProperty({ type: () => Produto, isArray: true })
  @OneToMany(() => Produto, (produto) => produto.categoria)
  produtos: Produto[];
}
