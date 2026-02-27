import { Router } from 'express';
import { z } from 'zod';
import { authenticateToken, optionalAuth } from '../middleware/auth';

const router = Router();

// Validation schemas
const createEmployeeSchema = z.object({
  employeeNum: z.string().min(3),
  firstName: z.string().min(2),
  lastName: z.string().min(2),
  middleName: z.string().optional(),
  position: z.string(),
  workshop: z.string(),
  phone: z.string().min(10),
  email: z.string().email().optional(),
  salary: z.number().positive(),
  hireDate: z.string(),
});

const updateEmployeeSchema = z.object({
  firstName: z.string().min(2).optional(),
  lastName: z.string().min(2).optional(),
  middleName: z.string().optional(),
  position: z.string().optional(),
  workshop: z.string().optional(),
  phone: z.string().min(10).optional(),
  email: z.string().email().optional(),
  salary: z.number().positive().optional(),
  status: z.enum(['ACTIVE', 'ON_VACATION', 'ON_SICK_LEAVE', 'FIRED']).optional(),
});

// GET /api/employees - Get all employees
router.get('/', optionalAuth, async (req, res) => {
  try {
    const { status, workshop } = req.query;

    const where: any = {};
    if (status) where.status = status;
    if (workshop) where.workshop = workshop;

    const employees = await req.prisma.employee.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      include: {
        attendances: {
          orderBy: { date: 'desc' },
          take: 5,
        },
        ratings: {
          orderBy: { date: 'desc' },
          take: 5,
        },
      },
    });

    res.json(employees);
  } catch (error: any) {
    console.error('Get employees error:', error);
    res.status(500).json({ error: 'Failed to get employees' });
  }
});

// GET /api/employees/:id - Get single employee
router.get('/:id', optionalAuth, async (req, res) => {
  try {
    const employee = await req.prisma.employee.findUnique({
      where: { id: req.params.id },
      include: {
        attendances: {
          orderBy: { date: 'desc' },
          take: 30,
        },
        ratings: {
          orderBy: { date: 'desc' },
          take: 10,
        },
      },
    });

    if (!employee) {
      return res.status(404).json({ error: 'Employee not found' });
    }

    res.json(employee);
  } catch (error: any) {
    console.error('Get employee error:', error);
    res.status(500).json({ error: 'Failed to get employee' });
  }
});

// POST /api/employees - Create new employee
router.post('/', authenticateToken, async (req, res) => {
  try {
    const data = createEmployeeSchema.parse(req.body);

    // Generate QR code
    const qrCode = `EMP-${data.employeeNum}-${Date.now()}`;

    const employee = await req.prisma.employee.create({
      data: {
        ...data,
        qrCode,
        hireDate: new Date(data.hireDate),
      },
    });

    res.status(201).json(employee);
  } catch (error: any) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: 'Validation error', details: error.errors });
    }
    console.error('Create employee error:', error);
    res.status(500).json({ error: 'Failed to create employee' });
  }
});

// PUT /api/employees/:id - Update employee
router.put('/:id', authenticateToken, async (req, res) => {
  try {
    const data = updateEmployeeSchema.parse(req.body);

    const employee = await req.prisma.employee.update({
      where: { id: req.params.id },
      data,
    });

    res.json(employee);
  } catch (error: any) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: 'Validation error', details: error.errors });
    }
    console.error('Update employee error:', error);
    res.status(500).json({ error: 'Failed to update employee' });
  }
});

// DELETE /api/employees/:id - Delete employee
router.delete('/:id', authenticateToken, async (req, res) => {
  try {
    await req.prisma.employee.delete({
      where: { id: req.params.id },
    });

    res.json({ message: 'Employee deleted successfully' });
  } catch (error: any) {
    console.error('Delete employee error:', error);
    res.status(500).json({ error: 'Failed to delete employee' });
  }
});

// PATCH /api/employees/:id/status - Update employee status
router.patch('/:id/status', authenticateToken, async (req, res) => {
  try {
    const { status } = req.body;

    const employee = await req.prisma.employee.update({
      where: { id: req.params.id },
      data: {
        status,
        ...(status === 'FIRED' && { fireDate: new Date() }),
      },
    });

    res.json(employee);
  } catch (error: any) {
    console.error('Update status error:', error);
    res.status(500).json({ error: 'Failed to update employee status' });
  }
});

// GET /api/employees/stats - Get employee statistics
router.get('/stats/summary', optionalAuth, async (req, res) => {
  try {
    const [
      totalEmployees,
      activeEmployees,
      onVacation,
      onSickLeave,
      firedEmployees,
    ] = await Promise.all([
      req.prisma.employee.count(),
      req.prisma.employee.count({ where: { status: 'ACTIVE' } }),
      req.prisma.employee.count({ where: { status: 'ON_VACATION' } }),
      req.prisma.employee.count({ where: { status: 'ON_SICK_LEAVE' } }),
      req.prisma.employee.count({ where: { status: 'FIRED' } }),
    ]);

    const totalSalary = await req.prisma.employee.aggregate({
      where: { status: 'ACTIVE' },
      _sum: { salary: true },
    });

    const byWorkshop = await req.prisma.employee.groupBy({
      by: ['workshop'],
      where: { status: 'ACTIVE' },
      _count: true,
    });

    res.json({
      total: totalEmployees,
      byStatus: {
        active: activeEmployees,
        onVacation,
        onSickLeave,
        fired: firedEmployees,
      },
      salarySum: totalSalary._sum.salary || 0,
      byWorkshop: byWorkshop.map(w => ({
        workshop: w.workshop,
        count: w._count,
      })),
    });
  } catch (error: any) {
    console.error('Get stats error:', error);
    res.status(500).json({ error: 'Failed to get employee statistics' });
  }
});

// POST /api/employees/:id/attendance - Record attendance
router.post('/:id/attendance', authenticateToken, async (req, res) => {
  try {
    const { type, address } = req.body;

    const employee = await req.prisma.employee.findUnique({
      where: { id: req.params.id },
    });

    if (!employee) {
      return res.status(404).json({ error: 'Employee not found' });
    }

    const attendance = await req.prisma.attendance.create({
      data: {
        employeeId: employee.id,
        type,
        address,
        checkIn: type === 'CHECK_IN' ? new Date() : undefined,
        checkOut: type === 'CHECK_OUT' ? new Date() : undefined,
      },
    });

    res.status(201).json(attendance);
  } catch (error: any) {
    console.error('Create attendance error:', error);
    res.status(500).json({ error: 'Failed to record attendance' });
  }
});

export default router;