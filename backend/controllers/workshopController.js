const Workshop = require('../models/Workshop');
const WorkshopRegistration = require('../models/WorkshopRegistration');
const { getOwnerContext } = require('../middleware/auth');

async function getWorkshops(req, res, next) {
  try {
    const { format, featured, scope } = req.query;
    const filter = {};

    if (featured === 'true') {
      filter.featuredOnHome = true;
    } else if (scope !== 'all') {
      filter.showOnWorkshopsPage = true;
    }

    if (format && format !== 'all') {
      filter.format = format;
    }

    const workshops = await Workshop.find(filter).sort({ createdAt: 1 }).lean();
    return res.json({ workshops });
  } catch (err) {
    return next(err);
  }
}

async function registerForWorkshop(req, res, next) {
  try {
    const { fullName, email, phone, workshopTitle, workshopId } = req.body;

    if (!fullName || !email || !phone || (!workshopTitle && !workshopId)) {
      return res.status(400).json({
        message: 'Full name, email, phone number, and selected workshop are required.',
      });
    }

    const query = workshopId
      ? { _id: workshopId }
      : { title: String(workshopTitle).trim() };

    const updatedWorkshop = await Workshop.findOneAndUpdate(
      { ...query, seatsLeft: { $gt: 0 } },
      { $inc: { seatsLeft: -1 } },
      { new: true }
    );

    if (!updatedWorkshop) {
      const exists = await Workshop.findOne(query).lean();
      if (!exists) {
        return res.status(404).json({ message: 'Selected workshop could not be found.' });
      }
      return res.status(409).json({ message: 'Sorry, this workshop is currently sold out.' });
    }

    const { ownerKey, userId } = getOwnerContext(req);
    const registrationCode = `CRW-${Date.now().toString(36).toUpperCase()}`;

    const registration = await WorkshopRegistration.create({
      registrationCode,
      workshopId: updatedWorkshop._id,
      workshopTitle: updatedWorkshop.title,
      price: updatedWorkshop.price,
      fullName: String(fullName).trim(),
      email: String(email).trim().toLowerCase(),
      phone: String(phone).trim(),
      userId,
      ownerKey,
    });

    return res.status(201).json({
      registration,
      workshop: updatedWorkshop,
      message: `Thank you, ${registration.fullName}! Your spot for "${updatedWorkshop.title}" is confirmed. We have sent joining details to ${registration.email}.`,
    });
  } catch (err) {
    return next(err);
  }
}

async function getMyWorkshopRegistrations(req, res, next) {
  try {
    const { ownerKey, userId } = getOwnerContext(req);
    const filter = userId
      ? { $or: [{ userId }, { email: req.user.email }] }
      : { ownerKey };
    const registrations = await WorkshopRegistration.find(filter)
      .sort({ createdAt: -1 })
      .lean();
    return res.json({ registrations });
  } catch (err) {
    return next(err);
  }
}

module.exports = {
  getWorkshops,
  registerForWorkshop,
  getMyWorkshopRegistrations,
};
