import React from 'react';

const InvoiceTemplateModern = ({ invoice: providedInvoice }) => {
  // Fallback data for testing if no prop is provided
  const invoice = providedInvoice || {
    _id: "INV000001",
    invoiceDate: new Date(),
    status: "Paid",
    memberId: {
      fullName: "Amit Verma",
      phone: "9876543210",
    },
    planType: "Quarterly Premium",
    periodStart: new Date(),
    periodEnd: new Date(new Date().setMonth(new Date().getMonth() + 3)),
    batchId: {
      batchName: "Evening Power Yoga",
      days: ["Tue", "Thu", "Sat"],
      startTime: "6:30 PM",
      endTime: "7:30 PM",
    },
    amount: 4500,
    paymentLink: "http://upi.link",
    updatedAt: new Date(),
    notes: "Includes complimentary mat usage.",
  };

  // Helper Functions
  const formatDate = (d) => (d ? new Date(d).toLocaleDateString("en-IN", { day: 'numeric', month: 'short', year: 'numeric' }) : "-");
  const amountInWords = (num) => `${num} Rupees Only`; // Simplified for demo

  const themeColor = "#0f766e"; // Deep Teal
  const lightGray = "#f8fafc";
  const darkText = "#1e293b";
  const mutedText = "#64748b";

  return (
    <div
      style={{
        maxWidth: "800px",
        margin: "20px auto",
        fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
        backgroundColor: "#ffffff",
        boxShadow: "0 20px 25px -5px rgba(0,0,0,0.1), 0 8px 10px -6px rgba(0,0,0,0.1)",
        overflow: "hidden",
        borderRadius: "12px",
      }}
    >
      {/* ================= STYLISH HEADER ================= */}
      <div
        style={{
          backgroundColor: themeColor,
          padding: "40px",
          color: "white",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          backgroundImage: "linear-gradient(135deg, #0f766e 0%, #0d9488 100%)"
        }}
      >
        <div>
          <h1 style={{ margin: 0, fontSize: "32px", fontWeight: "800", letterSpacing: "1px" }}>
            YOGSHALA.
          </h1>
          <p style={{ margin: "5px 0 0 0", opacity: 0.8, fontSize: "14px" }}>
            Mind. Body. Spirit.
          </p>
        </div>
        <div style={{ textAlign: "right" }}>
          <div style={{ 
             backgroundColor: "rgba(255,255,255,0.2)", 
             padding: "6px 16px", 
             borderRadius: "20px", 
             display: "inline-block",
             fontWeight: "600",
             fontSize: "13px",
             marginBottom: "8px"
          }}>
            {invoice.status.toUpperCase()}
          </div>
          <h2 style={{ margin: 0, fontSize: "24px", fontWeight: "600" }}>
            #{invoice._id.slice(-6)}
          </h2>
        </div>
      </div>

      <div style={{ padding: "40px" }}>
        {/* ================= INFO GRID ================= */}
        <div style={{ display: "grid", gridTemplateColumns: "1.5fr 1fr 1fr", gap: "30px", marginBottom: "50px" }}>
          
          {/* Column 1: Billed To */}
          <div>
            <h3 style={{ color: mutedText, fontSize: "12px", textTransform: "uppercase", letterSpacing: "1px", marginBottom: "10px" }}>Billed To</h3>
            <p style={{ margin: "0", fontSize: "18px", fontWeight: "700", color: darkText }}>{invoice.memberId?.fullName}</p>
            <p style={{ margin: "4px 0", color: mutedText }}>{invoice.memberId?.phone}</p>
            <p style={{ margin: "15px 0 0 0", fontSize: "13px", color: mutedText }}>
                Krishna Arcade, Bhopal,<br/> MP 462043
            </p>
          </div>

          {/* Column 2: Invoice Dates */}
          <div>
            <h3 style={{ color: mutedText, fontSize: "12px", textTransform: "uppercase", letterSpacing: "1px", marginBottom: "10px" }}>Dates</h3>
            <div style={{ marginBottom: "15px" }}>
                 <p style={{ margin: 0, fontWeight: "600", color: darkText }}>Issued Date</p>
                 <p style={{ margin: 0, color: mutedText }}>{formatDate(invoice.invoiceDate)}</p>
            </div>
            <div>
                 <p style={{ margin: 0, fontWeight: "600", color: darkText }}>Due Date</p>
                 <p style={{ margin: 0, color: mutedText }}>Due on Receipt</p>
            </div>
          </div>

           {/* Column 3: Batch Info */}
          <div>
             <h3 style={{ color: mutedText, fontSize: "12px", textTransform: "uppercase", letterSpacing: "1px", marginBottom: "10px" }}>Batch Details</h3>
             <p style={{ margin: 0, fontWeight: "600", color: themeColor }}>{invoice.batchId?.batchName}</p>
             <p style={{ margin: "4px 0", fontSize: "13px", color: mutedText }}>
                {invoice.batchId?.days.join(", ")}
             </p>
             <p style={{ margin: "4px 0", fontSize: "13px", color: mutedText }}>
                 {invoice.batchId?.startTime} - {invoice.batchId?.endTime}
             </p>
          </div>
        </div>


        {/* ================= MODERN TABLE ================= */}
        <table
          width="100%"
          cellPadding="0"
          cellSpacing="0"
          style={{ borderCollapse: "collapse", marginBottom: "30px" }}
        >
          <thead>
            <tr>
              <th align="left" style={{ padding: "15px 0", color: mutedText, fontSize: "13px", textTransform: "uppercase", letterSpacing: "1px", borderBottom: `2px solid ${lightGray}` }}>Item Description</th>
              <th align="left" style={{ padding: "15px 0", color: mutedText, fontSize: "13px", textTransform: "uppercase", letterSpacing: "1px", borderBottom: `2px solid ${lightGray}` }}>Period</th>
              <th align="right" style={{ padding: "15px 0", color: mutedText, fontSize: "13px", textTransform: "uppercase", letterSpacing: "1px", borderBottom: `2px solid ${lightGray}` }}>Amount</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={{ padding: "25px 0", borderBottom: `1px solid ${lightGray}` }}>
                <p style={{ margin: 0, fontWeight: "600", fontSize: "15px", color: darkText }}>Yoga Studio Access - {invoice.planType}</p>
              </td>
              <td style={{ padding: "25px 0", borderBottom: `1px solid ${lightGray}`, color: mutedText, fontSize: "14px" }}>
                 {formatDate(invoice.periodStart)} — {formatDate(invoice.periodEnd)}
              </td>
              <td align="right" style={{ padding: "25px 0", borderBottom: `1px solid ${lightGray}`, fontWeight: "700", fontSize: "16px", color: darkText }}>
                ₹{invoice.amount}
              </td>
            </tr>
            {/* You can add more rows here easily */}
          </tbody>
        </table>

        {/* ================= TOTALS & NOTES SECTION ================= */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
            
            {/* Left side: Notes & Payment Info */}
            <div style={{ flex: 1, paddingRight: "40px" }}>
                {invoice.notes && (
                    <div style={{ marginBottom: "20px", padding: "15px", backgroundColor: lightGray, borderRadius: "8px", fontSize: "13px", color: mutedText }}>
                        <strong>Note:</strong> {invoice.notes}
                    </div>
                )}
                 <p style={{ fontSize: "13px", color: mutedText, margin: "5px 0" }}>
                    <strong>Payment Status:</strong> Paid via {invoice.paymentLink ? "Online Method" : "Cash"} on {formatDate(invoice.updatedAt)}
                </p>
            </div>

             {/* Right side: Big Totals */}
            <div style={{ textAlign: "right", minWidth: "250px" }}>
                <div style={{ padding: "20px 0" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "10px", color: mutedText }}>
                        <span>Subtotal</span>
                        <span>₹{invoice.amount}</span>
                    </div>
                     <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "10px", color: mutedText }}>
                        <span>Tax (0%)</span>
                        <span>₹0.00</span>
                    </div>
                </div>
                <div style={{ borderTop: `2px solid ${lightGray}`, paddingTop: "20px" }}>
                     <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                        <span style={{ fontSize: "18px", fontWeight: "600", color: darkText }}>Total Due</span>
                        <span style={{ fontSize: "36px", fontWeight: "800", color: themeColor }}>₹{invoice.amount}</span>
                    </div>
                    <p style={{ margin: "10px 0 0 0", fontSize: "13px", fontStyle: "italic", color: mutedText }}>
                        {amountInWords(invoice.amount)}
                    </p>
                </div>
            </div>
        </div>

      </div>
      
      {/* ================= SLEEK FOOTER ================= */}
      <div style={{ 
          backgroundColor: lightGray, 
          padding: "20px", 
          textAlign: "center", 
          fontSize: "12px", 
          color: mutedText,
          borderTop: `1px solid #e2e8f0`
      }}>
        <p style={{ margin: 0 }}>Thank you for being part of the Yogshala community. Namaste 🙏</p>
      </div>

    </div>
  );
};

export default InvoiceTemplateModern;