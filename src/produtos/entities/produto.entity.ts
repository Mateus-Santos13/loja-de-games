import { Transform, TransformFnParams } from 'class-transformer';
import { IsNotEmpty, Length, IsNumber, Min } from 'class-validator';
import { Column, Entity, ManyToOne, PrimaryGeneratedColumn, UpdateDateColumn, JoinColumn } from 'typeorm';
import { Categoria } from '../../categoria/entities/categoria.entity';

@Entity({ name: 'tb_produtos' })
export class Produto {

    @PrimaryGeneratedColumn()
    id: number;

    @Transform(({ value }: TransformFnParams) => value?.trim())
    @IsNotEmpty({ message: 'O Nome do jogo é obrigatório' })
    @Length(2, 100, { message: 'O Nome deve ter entre 2 e 100 caracteres' })
    @Column({ length: 100, nullable: false })
    nome: string;

    @Transform(({ value }: TransformFnParams) => value?.trim())
    @IsNotEmpty({ message: 'A descrição é obrigatória' })
    @Length(10, 500, { message: 'A descrição deve ter entre 10 e 500 caracteres' })
    @Column({ length: 500, nullable: false })
    descricao: string;

    @IsNumber()
    @Min(0)
    @Column('decimal', { precision: 10, scale: 2, nullable: false })
    preco: number;

    @Transform(({ value }: TransformFnParams) => value?.trim())
    @IsNotEmpty({ message: 'A plataforma é obrigatória' })
    @Column({ length: 50, nullable: false })
    plataforma: string;

    @IsNumber()
    @Min(0)
    @Column({ nullable: false })
    estoque: number;

    @UpdateDateColumn()
    dataAtualizacao: Date;

    @ManyToOne(() => Categoria, (categoria) => categoria.produto, {
        onDelete: "CASCADE"
    })
    @JoinColumn({ name: "categoria_id" })
    categoria: Categoria;

}