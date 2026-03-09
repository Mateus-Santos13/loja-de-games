import { HttpException, HttpStatus, Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Categoria } from "../entities/categoria.entity";
import { DeleteResult, ILike, Repository } from "typeorm";

@Injectable()
export class CategoriaService {

    constructor(
        @InjectRepository(Categoria)
        private categoriaRepository: Repository<Categoria>,
    ) {}

    // Buscar todas as categorias
    async findAll(): Promise<Categoria[]> {
        return this.categoriaRepository.find({
            relations: {
                produto: true
            }
        });
    }

    // Buscar categoria por ID
    async findById(id: number): Promise<Categoria> {

        const categoria = await this.categoriaRepository.findOne({
            where: { id },
            relations: {
                produto: true
            }
        });

        if (!categoria) {
            throw new HttpException(
                'Categoria não encontrada!',
                HttpStatus.NOT_FOUND
            );
        }

        return categoria;
    }

    // Buscar categoria por descrição
    async findAllByDescricao(descricao: string): Promise<Categoria[]> {

        return this.categoriaRepository.find({
            where: {
                descricao: ILike(`%${descricao}%`)
            },
            relations: {
                produto: true
            }
        });
    }

    // Criar categoria
    async create(categoria: Categoria): Promise<Categoria> {
        return this.categoriaRepository.save(categoria);
    }

    // Atualizar categoria
    async update(categoria: Categoria): Promise<Categoria> {

        if (!categoria.id || categoria.id <= 0)
            throw new HttpException('ID da categoria inválido!', HttpStatus.BAD_REQUEST);

        await this.findById(categoria.id);

        return this.categoriaRepository.save(categoria);
    }

    // Deletar categoria
    async delete(id: number): Promise<DeleteResult> {

        await this.findById(id);

        return this.categoriaRepository.delete(id);
    }
}