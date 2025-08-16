import { Types } from 'mongoose';
import { Order } from '../model/order';
import { Patient } from '../model/patient';
import { success } from '../utils/response';

interface GetPatientsListOptions {
  page?: number;
  limit?: number;
  sortBy?: string;
  order?: 'asc' | 'desc';
}

export const getPatientsList = async (options: GetPatientsListOptions = {}) => {
  try {
    const {
      page = 1,
      limit = 10,
      sortBy = 'createdAt',
      order = 'desc',
    } = options;

    const patients = await Patient.find()
      .sort({ [sortBy]: order === 'asc' ? 1 : -1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .exec();

    if (!patients || patients.length === 0) {
      return success([]);
    }

    return success(patients.map((patient) => patient.toObject()));
  } catch (error) {
    throw error;
  }
};

export const getPatientById = async (id: string) => {
  try {
    const patient = await (
      await Patient.findById({ _id: new Types.ObjectId(id) })
    ).toObject();

    if (!patient) {
      return {
        success: false,
        error: 'Patient not found',
        code: 404,
        data: null,
      };
    }

    const orders = await Order.find({ patientId: patient.id }).exec();
    if (!orders || orders.length === 0) {
      return success({
        orders: [],
      });
    }

    return success({
      patientName: patient.name,
      orders: orders.map((order) => order.toObject()),
    });
  } catch (error) {
    throw error;
  }
};

export const createOrder = async (orderData: {
  patientId: string;
  message: string;
  createdByUser: string;
  updatedByUser: string;
  createdAt?: Date;
  updatedAt?: Date;
}) => {
  try {
    if (!orderData.patientId || !orderData.message) {
      return {
        success: false,
        error: 'Patient ID and message are required',
        code: 400,
        data: null,
      };
    }

    orderData.createdAt = new Date();
    orderData.updatedAt = new Date();

    const order = new Order(orderData);
    await order.save();
    return success();
  } catch (error) {
    throw error;
  }
};

export const updateOrder = async (
  orderId: string,
  orderData: Partial<{
    message: string;
    updatedByUser: string;
    updatedAt: Date;
  }>,
) => {
  try {
    if (!orderId || !orderData.message) {
      return {
        success: false,
        error: 'Order ID and message are required',
        code: 400,
        data: null,
      };
    }

    orderData.updatedAt = new Date();

    const order = await Order.findByIdAndUpdate(orderId, orderData, {
      new: true,
    });

    if (!order) {
      return {
        success: false,
        error: 'Order not found',
        code: 404,
        data: null,
      };
    }
    return success();
  } catch (error) {
    throw error;
  }
};
