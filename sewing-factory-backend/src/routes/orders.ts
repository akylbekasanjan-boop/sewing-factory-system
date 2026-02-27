import { Router, Response } from 'express';
import { z } from 'zod';
import { authenticateToken, optionalAuth } from '../middleware/auth';

const router = Router();

// Validation schemas
const createOrderSchema = z.object({
  client: z.string().min(2),
  clientPhone: z.string().optional(),
  clientEmail: z.string().email().optional(),
  model: z.string().min(2),
  quantity: z.number().int().positive(),
  cost: z.number().positive(),
  deadline: z.string(),
  notes: z.string().optional(),
});

const updateOrderSchema = z.object({
  client: z.string().min(2).optional(),
  clientPhone: z.string().optional(),
  clientEmail: z.string().email().optional(),
  model: z.string().min(2).optional(),
  quantity: z.number().int().positive().optional(),
  cost: z.number().positive().optional(),
  deadline: z.string().optional(),
  notes: z.string().optional(),
  status: z.enum(['CUTTING', 'SEWING', 'QC', 'PACKING', 'READY', 'DELIVERED', 'CANCELLED']).optional(),
  progress: z.number().int().min(0).max(100).optional(),
  defectRate: z.number().min(0).optional(),
});

// GET /api/orders - Get all orders
router.get('/', optionalAuth, async (req, res) => {
  try {
    const orders = await req.prisma.order.findMany({
      orderBy: { createdAt: 'desc' },
      include: {
        movements: {
          orderBy: { createdAt: 'desc' },
          take: 5,
        },
      },
    });

    res.json(orders);
  } catch (error: any) {
    console.error('Get orders error:', error);
    res.status(500).json({ error: 'Failed to get orders' });
  }
});

// GET /api/orders/:id - Get single order
router.get('/:id', optionalAuth, async (req, res) => {
  try {
    const order = await req.prisma.order.findUnique({
      where: { id: req.params.id },
      include: {
        movements: {
          orderBy: { createdAt: 'desc' },
        },
        qrCodes: true,
      },
    });

    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }

    res.json(order);
  } catch (error: any) {
    console.error('Get order error:', error);
    res.status(500).json({ error: 'Failed to get order' });
  }
});

// POST /api/orders - Create new order
router.post('/', authenticateToken, async (req, res) => {
  try {
    const data = createOrderSchema.parse(req.body);

    // Generate order number
    const year = new Date().getFullYear();
    const orderCount = await req.prisma.order.count({
      where: {
        createdAt: {
          gte: new Date(`${year}-01-01`),
          lt: new Date(`${year + 1}-01-01`),
        },
      },
    });
    const orderNumber = `З-${year}-${String(orderCount + 1).padStart(4, '0')}`;

    const order = await req.prisma.order.create({
      data: {
        orderNumber,
        ...data,
        deadline: new Date(data.deadline),
      },
      include: {
        movements: true,
      },
    });

    // Create initial movement
    await req.prisma.orderMovement.create({
      data: {
        orderId: order.id,
        workshop: 'Раскрой',
        status: 'CUTTING',
      },
    });

    res.status(201).json(order);
  } catch (error: any) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: 'Validation error', details: error.errors });
    }
    console.error('Create order error:', error);
    res.status(500).json({ error: 'Failed to create order' });
  }
});

// PUT /api/orders/:id - Update order
router.put('/:id', authenticateToken, async (req, res) => {
  try {
    const data = updateOrderSchema.parse(req.body);

    const order = await req.prisma.order.update({
      where: { id: req.params.id },
      data: {
        ...data,
        ...(data.deadline && { deadline: new Date(data.deadline) }),
      },
      include: {
        movements: true,
      },
    });

    res.json(order);
  } catch (error: any) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: 'Validation error', details: error.errors });
    }
    console.error('Update order error:', error);
    res.status(500).json({ error: 'Failed to update order' });
  }
});

// DELETE /api/orders/:id - Delete order
router.delete('/:id', authenticateToken, async (req, res) => {
  try {
    await req.prisma.order.delete({
      where: { id: req.params.id },
    });

    res.json({ message: 'Order deleted successfully' });
  } catch (error: any) {
    console.error('Delete order error:', error);
    res.status(500).json({ error: 'Failed to delete order' });
  }
});

// PATCH /api/orders/:id/status - Update order status
router.patch('/:id/status', authenticateToken, async (req, res) => {
  try {
    const { status, progress, workshop } = req.body;

    const order = await req.prisma.order.update({
      where: { id: req.params.id },
      data: {
        ...(status && { status }),
        ...(progress !== undefined && { progress }),
        ...(status === 'READY' && { completedAt: new Date() }),
      },
    });

    // Create movement record if workshop provided
    if (workshop && status) {
      await req.prisma.orderMovement.create({
        data: {
          orderId: order.id,
          workshop,
          status,
        },
      });
    }

    res.json(order);
  } catch (error: any) {
    console.error('Update status error:', error);
    res.status(500).json({ error: 'Failed to update order status' });
  }
});

// GET /api/orders/stats - Get order statistics
router.get('/stats/summary', optionalAuth, async (req, res) => {
  try {
    const [
      totalOrders,
      cuttingOrders,
      sewingOrders,
      qcOrders,
      readyOrders,
      deliveredOrders,
    ] = await Promise.all([
      req.prisma.order.count(),
      req.prisma.order.count({ where: { status: 'CUTTING' } }),
      req.prisma.order.count({ where: { status: 'SEWING' } }),
      req.prisma.order.count({ where: { status: 'QC' } }),
      req.prisma.order.count({ where: { status: 'READY' } }),
      req.prisma.order.count({ where: { status: 'DELIVERED' } }),
    ]);

    const avgProgress = await req.prisma.order.aggregate({
      _avg: { progress: true },
    });

    res.json({
      total: totalOrders,
      byStatus: {
        cutting: cuttingOrders,
        sewing: sewingOrders,
        qc: qcOrders,
        ready: readyOrders,
        delivered: deliveredOrders,
      },
      avgProgress: Math.round(avgProgress._avg.progress || 0),
    });
  } catch (error: any) {
    console.error('Get stats error:', error);
    res.status(500).json({ error: 'Failed to get order statistics' });
  }
});

export default router;