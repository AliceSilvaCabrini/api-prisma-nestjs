import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class PostsService {
  constructor(private prisma: PrismaService) {}

  async create(data) {
    return this.prisma.post.create({ data });
  }

 async findAll(authorId?: string, date?: string) {
  const filters: any = {};

  if (authorId) {
    filters.authorId = Number(authorId);
  }

  if (date) {
    filters.createdAt = {
      gte: new Date(`${date}T00:00:00.000Z`),
      lt: new Date(`${date}T23:59:59.999Z`),
    };
  }

  return this.prisma.post.findMany({
    where: filters,
  });
}

  async findOne(id: number) {
    return this.prisma.post.findUnique({ where: { id } });
  }

  async update(id: number, data) {
    return this.prisma.post.update({
      where: { id },
      data,
    });
  }

  

  async remove(id: number) {
    return this.prisma.post.delete({ where: { id } });
  }
}
