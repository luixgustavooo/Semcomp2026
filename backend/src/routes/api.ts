import { Router } from 'express';

const router = Router();

// Building overview & telemetry
router.get('/buildings/:id/overview', (req, res) => {
  res.json({
    currentPowerKw: 47.3,
    expectedPowerKw: 39.8,
    wastedEnergyTodayKwh: 17.4,
    estimatedCostToday: 16.81,
    estimatedCo2TodayKg: 1.04,
    activeGhosts: 6,
    ghostScore: 37,
  });
});

// Ghost events list & details
router.get('/ghost-events', (req, res) => {
  res.json({ status: 'success', count: 6, data: [] });
});

router.get('/ghost-events/:id', (req, res) => {
  res.json({
    id: 382,
    type: 'EMPTY_ROOM',
    device: 'AC Room 204',
    zone: 'Room 204',
    severity: 'HIGH',
    ghostScore: 96,
    confidence: 96,
    occupancy: 0,
    powerWatts: 1820,
    expectedPowerWatts: 150,
    durationMinutes: 47,
    estimatedWastedKwh: 1.42,
    estimatedCost: 1.37,
    estimatedCo2: 0.085,
    recommendation: 'Turn off HVAC while room remains unoccupied.',
  });
});

router.post('/ghost-events/:id/resolve', (req, res) => {
  res.json({ status: 'RESOLVED', message: 'Ghost event resolved and device set to Standby.' });
});

router.post('/ghost-events/:id/ignore', (req, res) => {
  res.json({ status: 'IGNORED', message: 'Ghost event ignored.' });
});

// Ingest telemetry from MQTT / Gateway
router.post('/telemetry/energy', (req, res) => {
  res.status(201).json({ status: 'ACK', receivedAt: new Date().toISOString() });
});

router.post('/telemetry/occupancy', (req, res) => {
  res.status(201).json({ status: 'ACK', receivedAt: new Date().toISOString() });
});

export default router;
