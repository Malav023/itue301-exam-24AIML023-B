const router = require('express').Router();
const Parcel = require('../models/Parcel');
const Hub = require('../models/Hub');
const authGuard = require('../middleware/authGuard');
const authorize = require('../middleware/authorize');
const validateParcel = require('../middleware/validateParcel');
const Customer = require('../models/Customer');
const parcelEvents = require('../events/parcelEvents');
const charge = require('../utils/charge');

const FLOW = ['booked', 'in-transit', 'out-for-delivery', 'delivered'];

router.post('/', authGuard, authorize('customer'), validateParcel, async (req, res) => {
  const { originHubId, destinationCity, weightKg, serviceType = 'standard' } = req.body;
  const hub = await Hub.findById(originHubId);
  if (!hub || !hub.isOperational)
    return res.status(400).json({ success: false, message: 'Origin hub does not exist or is not operational' });
  const parcel = await Parcel.create({
    trackingId: 'SP' + Date.now() + Math.floor(1000 + Math.random() * 9000),
    customerId: req.user.id,
    originHubId, destinationCity: destinationCity.trim(), weightKg, serviceType,
    charge: charge(weightKg, serviceType), // client-sent charge is ignored
  });
  const customer = await Customer.findById(req.user.id).select('email');
  res.status(201).json({ success: true, parcel });
  parcelEvents.emit('parcel-booked', { trackingId: parcel.trackingId, destinationCity: parcel.destinationCity, email: customer?.email });
});

router.get('/', authGuard, authorize('agent'), async (req, res) => {
  const parcels = await Parcel.find().sort({ createdAt: -1 })
    .populate('originHubId', 'name city').populate('customerId', 'name email');
  res.json({ success: true, parcels });
});

router.get('/my', authGuard, authorize('customer'), async (req, res) => {
  const parcels = await Parcel.find({ customerId: req.user.id })
    .sort({ createdAt: -1 }).populate('originHubId', 'name city');
  res.json({ success: true, parcels });
});

router.patch('/:id/cancel', authGuard, authorize('customer'), async (req, res) => {
  const parcel = await Parcel.findById(req.params.id);
  if (!parcel) return res.status(404).json({ success: false, message: 'Parcel not found' });
  if (String(parcel.customerId) !== req.user.id)
    return res.status(403).json({ success: false, message: 'Not your parcel' });
  if (parcel.status !== 'booked')
    return res.status(400).json({ success: false, message: 'Only booked parcels can be cancelled' });
  parcel.status = 'cancelled';
  await parcel.save();
  res.json({ success: true, parcel });
});

router.patch('/:id/status', authGuard, authorize('agent'), async (req, res) => {
  const parcel = await Parcel.findById(req.params.id);
  if (!parcel) return res.status(404).json({ success: false, message: 'Parcel not found' });
  const next = FLOW.indexOf(req.body.status);
  const cur = FLOW.indexOf(parcel.status); // -1 for cancelled
  if (next === -1 || cur === -1 || next !== cur + 1)
    return res.status(400).json({ success: false, message: `Cannot move from ${parcel.status} to ${req.body.status}` });
  parcel.status = req.body.status;
  await parcel.save();
  res.json({ success: true, parcel });
});

module.exports = router;
