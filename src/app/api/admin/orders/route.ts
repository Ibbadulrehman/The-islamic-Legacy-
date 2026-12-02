import { NextRequest, NextResponse } from 'next/server';
import { checkAdminRequestAuth } from '@/lib/adminAuth';
import { getOrders, updateOrderStatus, deleteOrder } from '@/lib/db';

export async function GET(req: NextRequest) {
  if (!checkAdminRequestAuth(req)) {
    return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });
  }

  const orders = await getOrders();
  return NextResponse.json({ success: true, orders });
}

export async function PATCH(req: NextRequest) {
  if (!checkAdminRequestAuth(req)) {
    return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });
  }

  try {
    const { id, orderStatus, paymentStatus } = await req.json();

    if (!id || !orderStatus) {
      return NextResponse.json(
        { success: false, message: 'Order ID and new status are required' },
        { status: 400 }
      );
    }

    const updated = await updateOrderStatus(id, orderStatus, paymentStatus);
    if (!updated) {
      return NextResponse.json({ success: false, message: 'Order not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true, order: updated });
  } catch (error) {
    console.error('Error updating order status:', error);
    return NextResponse.json({ success: false, message: 'Failed to update order' }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  if (!checkAdminRequestAuth(req)) {
    return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });
  }

  const { searchParams } = new URL(req.url);
  const id = searchParams.get('id');

  if (!id) {
    return NextResponse.json({ success: false, message: 'Order ID is required' }, { status: 400 });
  }

  const deleted = await deleteOrder(id);
  if (deleted) {
    return NextResponse.json({ success: true, message: 'Order deleted successfully' });
  }
  return NextResponse.json({ success: false, message: 'Order not found' }, { status: 404 });
}
