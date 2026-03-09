import { Transform, TransformFnParams } from 'class-transformer';
import { IsNotEmpty, Length } from 'class-validator';
import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { Produto } from '../../produtos/entities/produto.entity';

@Entity({ name: 'tb_categorias' })
export class Categoria {

    @PrimaryGeneratedColumn()
    id: number;

    @Transform(({ value }: TransformFnParams) => value?.trim())
    @IsNotEmpty({ message: 'A Descrição é Obrigatória' })
    @Length(2, 255, { message: 'A Descrição deve ter entre 5 e 255 caracteres' })
    @Column({ length: 255, nullable: false })
    descricao: string;

    @OneToMany(() => Produto, (produto) => produto.categoria)
    produto: Produto[];

}