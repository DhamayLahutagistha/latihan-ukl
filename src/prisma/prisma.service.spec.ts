import { Test, TestingModule } from '@nestjs/testing';
import { PrismaService } from './prisma.service';
// Use the PrismaService implementation from './prisma.service' — do not redeclare it here.
describe('PrismaService', () => {
  let service: PrismaService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [PrismaService],
    }).compile();

    service = module.get<PrismaService>(PrismaService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
