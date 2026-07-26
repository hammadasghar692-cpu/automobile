import React from 'react';
import { useShop } from '../../context/ShopContext';
import { Printer, Download, X, ShieldCheck, FileText, CheckCircle2 } from 'lucide-react';

export const PdfInvoiceModal: React.FC = () => {
  const { invoiceModalOrder, setInvoiceModalOrder, formatPrice } = useShop();

  if (!invoiceModalOrder) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 overflow-y-auto">
      <div className="relative bg-zinc-900 border border-zinc-800 rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto p-8 text-white shadow-2xl print:max-w-none print:w-full print:bg-white print:text-black print:p-0 print:border-0">
        
        {/* Action Header */}
        <div className="flex items-center justify-between border-b border-zinc-800 pb-6 mb-6 print:hidden">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-red-600/20 text-red-500 rounded-lg">
              <FileText className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-bold tracking-wide">Official Commercial Invoice</h2>
              <p className="text-xs text-zinc-400">Order #{invoiceModalOrder.orderNumber}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={handlePrint}
              className="flex items-center gap-2 px-4 py-2 bg-red-600 hover:bg-red-700 text-white font-medium rounded-lg text-sm transition-all shadow-lg shadow-red-900/30"
            >
              <Printer className="w-4 h-4" />
              Print / Save PDF
            </button>
            <button
              onClick={() => setInvoiceModalOrder(null)}
              className="p-2 text-zinc-400 hover:text-white bg-zinc-800 hover:bg-zinc-700 rounded-lg transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Invoice Area */}
        <div className="bg-zinc-950 p-8 rounded-xl border border-zinc-800 print:bg-white print:text-black print:border-0 print:p-0">
          
          {/* Header Branding */}
          <div className="flex justify-between items-start border-b border-zinc-800 print:border-zinc-300 pb-6 mb-8">
            <div>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded bg-gradient-to-br from-red-600 to-red-800 flex items-center justify-center text-white font-black text-lg shadow-lg shadow-red-900/40">
                  A
                </div>
                <span className="text-2xl font-black tracking-wider uppercase text-white print:text-black">
                  AUTODECOR <span className="text-red-500">HUB</span>
                </span>
              </div>
              <p className="text-xs text-zinc-400 print:text-zinc-600 mt-2">
                World-Class Automobile Accessories & Bespoke Motorsport Engineering
              </p>
              <p className="text-xs text-zinc-500 print:text-zinc-600">
                100 Wilshire Blvd, Santa Monica, CA 90401, USA | Concierge: +1 (800) 555-AUTO
              </p>
            </div>

            <div className="text-right">
              <span className="px-3 py-1 text-xs font-bold uppercase tracking-widest bg-red-950/60 text-red-400 border border-red-800/40 rounded-full print:border-red-600 print:text-red-700">
                INVOICE
              </span>
              <p className="text-sm font-semibold mt-3 text-white print:text-black">
                Invoice No: <span className="text-red-500 font-mono">INV-{invoiceModalOrder.orderNumber}</span>
              </p>
              <p className="text-xs text-zinc-400 print:text-zinc-600 mt-1">
                Date: {new Date(invoiceModalOrder.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
              </p>
              <p className="text-xs text-zinc-400 print:text-zinc-600">
                Status: <span className="text-emerald-400 font-medium print:text-emerald-700">{invoiceModalOrder.paymentStatus}</span>
              </p>
            </div>
          </div>

          {/* Billed To & Shipped To */}
          <div className="grid grid-cols-2 gap-8 mb-8">
            <div className="p-4 bg-zinc-900/50 print:bg-zinc-100 rounded-lg border border-zinc-800 print:border-zinc-300">
              <p className="text-xs font-bold uppercase tracking-wider text-red-500 mb-2">Billed & Shipped To:</p>
              <p className="text-sm font-bold text-white print:text-black">{invoiceModalOrder.customerName}</p>
              <p className="text-xs text-zinc-300 print:text-zinc-700 mt-1">{invoiceModalOrder.shippingAddress.addressLine1}</p>
              {invoiceModalOrder.shippingAddress.addressLine2 && (
                <p className="text-xs text-zinc-300 print:text-zinc-700">{invoiceModalOrder.shippingAddress.addressLine2}</p>
              )}
              <p className="text-xs text-zinc-300 print:text-zinc-700">
                {invoiceModalOrder.shippingAddress.city}, {invoiceModalOrder.shippingAddress.state} {invoiceModalOrder.shippingAddress.postalCode}
              </p>
              <p className="text-xs text-zinc-300 print:text-zinc-700">{invoiceModalOrder.shippingAddress.country}</p>
              <p className="text-xs text-zinc-400 print:text-zinc-600 mt-2">Email: {invoiceModalOrder.customerEmail}</p>
              <p className="text-xs text-zinc-400 print:text-zinc-600">Phone: {invoiceModalOrder.customerPhone}</p>
            </div>

            <div className="p-4 bg-zinc-900/50 print:bg-zinc-100 rounded-lg border border-zinc-800 print:border-zinc-300">
              <p className="text-xs font-bold uppercase tracking-wider text-red-500 mb-2">Logistics Details:</p>
              <p className="text-xs text-zinc-300 print:text-zinc-700 font-medium">
                Carrier: <span className="text-white print:text-black">{invoiceModalOrder.carrier || 'FedEx Custom Critical'}</span>
              </p>
              <p className="text-xs text-zinc-300 print:text-zinc-700 font-medium mt-1">
                Tracking Number: <span className="font-mono text-red-400 print:text-red-700">{invoiceModalOrder.trackingNumber || 'FDX-PENDING'}</span>
              </p>
              <p className="text-xs text-zinc-300 print:text-zinc-700 font-medium mt-1">
                Payment Method: <span className="text-white print:text-black">{invoiceModalOrder.paymentMethod}</span>
              </p>
              <div className="mt-3 pt-3 border-t border-zinc-800 print:border-zinc-300 flex items-center gap-2 text-emerald-400 text-xs font-semibold">
                <ShieldCheck className="w-4 h-4 text-emerald-500" />
                100% Guaranteed Fitment & Insured Air Transit
              </div>
            </div>
          </div>

          {/* Items Table */}
          <table className="w-full text-left mb-8 border-collapse">
            <thead>
              <tr className="border-b border-zinc-800 print:border-zinc-300 text-xs uppercase tracking-wider text-zinc-400 print:text-zinc-700">
                <th className="py-3 px-2">Item Description</th>
                <th className="py-3 px-2 text-center">SKU</th>
                <th className="py-3 px-2 text-center">Qty</th>
                <th className="py-3 px-2 text-right">Unit Price</th>
                <th className="py-3 px-2 text-right">Total</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/60 print:divide-zinc-200 text-sm">
              {invoiceModalOrder.items.map((item) => (
                <tr key={item.id} className="text-zinc-200 print:text-black">
                  <td className="py-4 px-2">
                    <p className="font-semibold text-white print:text-black">{item.productName}</p>
                    {item.fittedVehicle && (
                      <p className="text-xs text-red-400 print:text-red-700 mt-0.5">
                        Vehicle Fitment: {item.fittedVehicle}
                      </p>
                    )}
                  </td>
                  <td className="py-4 px-2 text-center font-mono text-xs text-zinc-400 print:text-zinc-600">
                    {item.sku}
                  </td>
                  <td className="py-4 px-2 text-center font-bold">{item.quantity}</td>
                  <td className="py-4 px-2 text-right font-medium">{formatPrice(item.unitPrice)}</td>
                  <td className="py-4 px-2 text-right font-bold text-white print:text-black">{formatPrice(item.totalPrice)}</td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Pricing Totals */}
          <div className="flex justify-end mb-8">
            <div className="w-72 space-y-2 text-sm text-zinc-300 print:text-zinc-800">
              <div className="flex justify-between py-1 border-b border-zinc-800/80 print:border-zinc-200">
                <span>Subtotal:</span>
                <span className="font-medium">{formatPrice(invoiceModalOrder.subtotal)}</span>
              </div>
              {invoiceModalOrder.discount > 0 && (
                <div className="flex justify-between py-1 border-b border-zinc-800/80 print:border-zinc-200 text-red-400 print:text-red-700">
                  <span>Discount ({invoiceModalOrder.couponCode}):</span>
                  <span className="font-medium">-{formatPrice(invoiceModalOrder.discount)}</span>
                </div>
              )}
              <div className="flex justify-between py-1 border-b border-zinc-800/80 print:border-zinc-200">
                <span>VIP Express Shipping:</span>
                <span className="font-medium">{invoiceModalOrder.shippingFee === 0 ? 'FREE' : formatPrice(invoiceModalOrder.shippingFee)}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-zinc-800/80 print:border-zinc-200">
                <span>Estimated Sales Tax (8%):</span>
                <span className="font-medium">{formatPrice(invoiceModalOrder.tax)}</span>
              </div>
              <div className="flex justify-between py-2 text-base font-black text-white print:text-black border-t-2 border-red-600 mt-2">
                <span>Grand Total:</span>
                <span className="text-red-500 font-mono text-lg">{formatPrice(invoiceModalOrder.total)}</span>
              </div>
            </div>
          </div>

          {/* Footer Terms */}
          <div className="pt-6 border-t border-zinc-800 print:border-zinc-300 text-xs text-zinc-400 print:text-zinc-600 flex justify-between items-center">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-red-500" />
              <span>Certified Original Brand Warranty Included</span>
            </div>
            <p>Thank you for choosing AutoDecor Hub</p>
          </div>

        </div>
      </div>
    </div>
  );
};
