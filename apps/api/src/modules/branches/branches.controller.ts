import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { BranchesService } from './branches.service.js';
import { CreateBranchDto } from './dto/create-branch.dto.js';
import { UpdateBranchDto } from './dto/update-branch.dto.js';
import { ListBranchesDto } from './dto/list-branches.dto.js';
import { BranchResponseDto } from './dto/branch-response.dto.js';

@ApiTags('Branches')
@Controller('branches')
export class BranchesController {
  constructor(private readonly branchesService: BranchesService) {}

  @Post()
  @ApiOperation({ summary: 'Create a branch' })
  @ApiResponse({ status: 201, type: BranchResponseDto })
  async create(@Body() createDto: CreateBranchDto) {
    const branch = await this.branchesService.create(createDto);
    return BranchResponseDto.fromEntity(branch);
  }

  @Get()
  @ApiOperation({ summary: 'Get all branches with pagination' })
  @ApiResponse({ status: 200, type: [BranchResponseDto] })
  async findAll(@Query() listDto: ListBranchesDto) {
    const { items, meta } = await this.branchesService.findAll(listDto);
    return {
      items: items.map((b) => BranchResponseDto.fromEntity(b)),
      meta,
    };
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a single branch' })
  @ApiResponse({ status: 200, type: BranchResponseDto })
  async findOne(@Param('id') id: string) {
    const branch = await this.branchesService.findOne(id);
    if (!branch) {
      return null;
    }
    return BranchResponseDto.fromEntity(branch);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a branch' })
  @ApiResponse({ status: 200, type: BranchResponseDto })
  async update(
    @Param('id') id: string,
    @Body() updateDto: UpdateBranchDto,
  ) {
    const branch = await this.branchesService.update(id, updateDto);
    if (!branch) {
      return null;
    }
    return BranchResponseDto.fromEntity(branch);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a branch (soft delete)' })
  @ApiResponse({ status: 204 })
  async remove(@Param('id') id: string) {
    await this.branchesService.remove(id);
  }
}
