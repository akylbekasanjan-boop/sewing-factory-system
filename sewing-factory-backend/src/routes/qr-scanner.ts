import express from 'express';

const router = express.Router();

// Scan QR code and process it
router.post('/scan', async (req: any, res) => {
  try {
    const { code, type, device, location } = req.body;

    if (!code) {
      return res.status(400).json({ error: 'QR code is required' });
    }

    // Find the QR code in database
    const qrCode = await req.prisma.qRCode.findUnique({
      where: { code }
    });

    if (!qrCode) {
      return res.status(404).json({ error: 'QR code not found' });
    }

    if (!qrCode.isActive) {
      return res.status(400).json({ error: 'QR code is inactive' });
    }

    if (qrCode.expiresAt && new Date(qrCode.expiresAt) < new Date()) {
      return res.status(400).json({ error: 'QR code has expired' });
    }

    // Process based on type
    let result;
    switch (qrCode.type) {
      case 'EMPLOYEE':
        result = await processEmployeeScan(req.prisma, qrCode, code, device, location);
        break;
      case 'ORDER':
        result = await processOrderScan(req.prisma, qrCode, code, device, location);
        break;
      case 'MATERIAL':
        result = await processMaterialScan(req.prisma, qrCode, code, device, location);
        break;
      case 'WORKSHOP':
        result = await processWorkshopScan(req.prisma, qrCode, code, device, location);
        break;
      default:
        return res.status(400).json({ error: 'Unknown QR code type' });
    }

    // Update QR code scan count and log scan history
    await Promise.all([
      req.prisma.qRCode.update({
        where: { id: qrCode.id },
        data: { scans: { increment: 1 } }
      }),
      req.prisma.qRScan.create({
        data: {
          qrCodeId: qrCode.id,
          code,
          action: `${qrCode.type}_SCANNED`,
          device,
          location
        }
      })
    ]);

    res.json({
      success: true,
      type: qrCode.type,
      ...result
    });

  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// Process employee scan - time tracking
async function processEmployeeScan(prisma: any, qrCode: any, code: string, device?: string, location?: string) {
  const employee = await prisma.employee.findUnique({
    where: { qrCode: code }
  });

  if (!employee) {
    throw new Error('Employee not found');
  }

  if (employee.status !== 'ACTIVE') {
    throw new Error('Employee is not active');
  }

  // Check for existing checked-in record without check-out
  const today = new Date().toISOString().split('T')[0];
  const existingAttendance = await prisma.attendance.findFirst({
    where: {
      employeeId: employee.id,
      date: {
        gte: new Date(today),
        lt: new Date(new Date(today).getTime() + 24 * 60 * 60 * 1000)
      },
      checkIn: { not: null },
      checkOut: null
    }
  });

  let attendance;
  if (existingAttendance) {
    // Check out
    attendance = await prisma.attendance.update({
      where: { id: existingAttendance.id },
      data: {
        checkOut: new Date(),
        type: 'CHECK_OUT',
        address: location
      }
    });
  } else {
    // Check in
    attendance = await prisma.attendance.create({
      data: {
        employeeId: employee.id,
        checkIn: new Date(),
        type: 'CHECK_IN',
        address: location
      }
    });
  }

  return {
    employee: {
      id: employee.id,
      name: `${employee.firstName} ${employee.lastName}`,
      position: employee.position,
      workshop: employee.workshop
    },
    action: existingAttendance ? 'CHECK_OUT' : 'CHECK_IN',
    time: existingAttendance ? attendance.checkOut : attendance.checkIn
  };
}

// Process order scan
async function processOrderScan(prisma: any, qrCode: any, code: string, device?: string, location?: string) {
  const order = await prisma.order.findUnique({
    where: { id: qrCode.entityId },
    include: { movements: true }
  });

  if (!order) {
    throw new Error('Order not found');
  }

  return {
    order: {
      id: order.id,
      orderNumber: order.orderNumber,
      model: order.model,
      status: order.status,
      progress: order.progress
    },
    message: 'Order scanned successfully'
  };
}

// Process material scan
async function processMaterialScan(prisma: any, qrCode: any, code: string, device?: string, location?: string) {
  const material = await prisma.material.findUnique({
    where: { id: qrCode.entityId },
    include: { movements: true }
  });

  if (!material) {
    throw new Error('Material not found');
  }

  return {
    material: {
      id: material.id,
      code: material.code,
      name: material.name,
      quantity: material.quantity,
      status: material.status
    },
    message: 'Material scanned successfully'
  };
}

// Process workshop scan
async function processWorkshopScan(prisma: any, qrCode: any, code: string, device?: string, location?: string) {
  const workshop = await prisma.workshop.findUnique({
    where: { id: qrCode.entityId }
  });

  if (!workshop) {
    throw new Error('Workshop not found');
  }

  return {
    workshop: {
      id: workshop.id,
      name: workshop.name,
      capacity: workshop.capacity,
      currentLoad: workshop.currentLoad
    },
    message: 'Workshop scanned successfully'
  };
}

// Get scan history
router.get('/scan-history', async (req: any, res) => {
  try {
    const { limit = 50, offset = 0 } = req.query;

    const [scans, total] = await Promise.all([
      req.prisma.qRScan.findMany({
        orderBy: { scannedAt: 'desc' },
        take: Number(limit),
        skip: Number(offset),
        include: {
          qrCode: true
        }
      }),
      req.prisma.qRScan.count()
    ]);

    res.json({
      scans,
      total,
      limit: Number(limit),
      offset: Number(offset)
    });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// Get today's attendance
router.get('/attendance-today', async (req: any, res) => {
  try {
    const today = new Date().toISOString().split('T')[0];

    const attendance = await req.prisma.attendance.findMany({
      where: {
        date: {
          gte: new Date(today),
          lt: new Date(new Date(today).getTime() + 24 * 60 * 60 * 1000)
        }
      },
      include: {
        employee: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            position: true,
            workshop: true
          }
        }
      },
      orderBy: { checkIn: 'desc' }
    });

    res.json(attendance);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

export default router;