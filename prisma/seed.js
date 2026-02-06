import 'dotenv/config';
import pkg from '@prisma/client';
const { PrismaClient } = pkg;
import { PrismaPg } from '@prisma/adapter-pg';
import pg from 'pg';

const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
    console.log('🌱 Iniciando seed...');

    await prisma.food.createMany({
        data: [
            {
                nome: 'Pizza Margherita',
                descricao: 'Pizza clássica com molho de tomate, queijo e manjericão',
                categoria: 'Prato Principal',
                preco: 25.0,
                disponivel: true,
            },
            {
                nome: 'Hambúrguer',
                descricao: 'Hambúrguer suculento com queijo e bacon',
                categoria: 'Prato Principal',
                preco: 15.0,
                disponivel: true,
            },
            {
                nome: 'Salada Caesar',
                descricao: 'Salada com alface, croutons e molho Caesar',
                categoria: 'Entrada',
                preco: 12.0,
                disponivel: true,
            },
            {
                nome: 'Sorvete de Baunilha',
                descricao: 'Sorvete cremoso de baunilha',
                categoria: 'Sobremesa',
                preco: 8.0,
                disponivel: false,
            },
            {
                nome: 'Sushi',
                descricao: 'Peixe fresco com arroz',
                categoria: 'Prato Principal',
                preco: 30.0,
                disponivel: true,
            },
            {
                nome: 'Tacos',
                descricao: 'Tortilhas com carne e vegetais',
                categoria: 'Prato Principal',
                preco: 10.0,
                disponivel: false,
            },
            {
                nome: 'Lasanha',
                descricao: 'Massa com carne moída e queijo',
                categoria: 'Prato Principal',
                preco: 20.0,
                disponivel: true,
            },
            {
                nome: 'Bolo de Chocolate',
                descricao: 'Bolo rico em chocolate',
                categoria: 'Sobremesa',
                preco: 15.0,
                disponivel: true,
            },
            { nome: 'Café', descricao: 'Café preto forte', categoria: 'Bebida', preco: 3.0 },
            {
                nome: 'Suco de Laranja',
                descricao: 'Suco natural de laranja',
                categoria: 'Bebida',
                preco: 5.0,
                disponivel: false,
            },
        ],
    });

    console.log('✅ Seed concluído!');
}

main()
    .catch((e) => {
        console.error('❌ Erro no seed:', e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
