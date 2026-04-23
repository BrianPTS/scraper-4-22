import { NextResponse } from 'next/server';
import { requireFeatureFlag } from '@/lib/featureFlags';

// Must stay in sync with the csvColumns list in actions/csvActions.tsx. Inlined
// here because csvActions.tsx uses `'use server'` and can't export constants.
const CSV_HEADERS = [
  'inventory_id', 'event_name', 'venue_name', 'event_date', 'event_id',
  'quantity', 'section', 'row', 'seats', 'barcodes', 'internal_notes',
  'public_notes', 'tags', 'list_price', 'face_price', 'taxed_cost', 'cost',
  'hide_seats', 'in_hand', 'in_hand_date', 'instant_transfer',
  'files_available', 'split_type', 'custom_split', 'stock_type', 'zone',
  'shown_quantity', 'passthrough',
].join(',');

export async function GET() {
  const blocked = await requireFeatureFlag('csvManualExport');
  if (blocked) return blocked;

  const csv = CSV_HEADERS + '\n';
  return new NextResponse(csv, {
    status: 200,
    headers: {
      'Content-Type': 'text/csv; charset=utf-8',
      'Content-Disposition': `attachment; filename="blank-inventory-${new Date().toISOString().slice(0, 10)}.csv"`,
      'Cache-Control': 'no-store',
    },
  });
}
