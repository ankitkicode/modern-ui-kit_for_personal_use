const InvoiceTemplate = () => {

  const invoice =  {
    _id: "INV000001",
    invoiceDate: new Date(),
    status: "Paid",
    memberId: {
      fullName: "John Doe",
      phone: "1234567890",
    },
    planType: "Monthly",
    periodStart: new Date(),
    periodEnd: new Date(),
    batchId: {
      batchName: "Morning Batch",
      days: ["Monday", "Wednesday", "Friday"],
      startTime: "6:00 AM",
      endTime: "7:00 AM",
    },
    amount: 1500,
    paymentLink: "http://payment.link",
    updatedAt: new Date(),
    notes: "Thank you for your payment.",
  };


  const formatDate = (d) =>
    d ? new Date(d).toLocaleDateString("en-IN") : "-";

  const amountInWords = (num) => `Rupees ${num} Only`;

  const batchDays =
    invoice.batchId?.days && invoice.batchId.days.length
      ? invoice.batchId.days.join(", ")
      : "-";

  return (
    <div
      style={{
        maxWidth: "820px",
        margin: "0 auto",
        fontFamily: "Arial, Helvetica, sans-serif",
        color: "#111",
        backgroundColor: "#ffffff",
        border: "1px solid #e5e7eb",
        padding: "32px",
      }}
    >
      {/* ================= HEADER ================= */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          borderBottom: "2px solid #111",
          paddingBottom: "12px",
          marginBottom: "24px",
        }}
      >
        <div>
          <h1 style={{ margin: 0, fontSize: "26px", letterSpacing: "1px" }}>
            YOGSHALA
          </h1>
          <p style={{ margin: "4px 0", fontSize: "13px", color: "#555" }}>
            Yoga & Wellness Studio
          </p>
            <p style={{ margin: "4px 0", fontSize: "13px", color: "#555" }}>
               Krishna Arcade, Bagsewaniya, Sant Ashram Nagar, BHEL Sangam Colony, <br /> Bagmugaliya, Bhopal, Madhya Pradesh 462043
            </p>
           
        </div>

        <div style={{ textAlign: "right", fontSize: "13px" }}>
          <p style={{ margin: "2px 0" }}>
            <b>Invoice No:</b> INV-{invoice._id.slice(-6).toUpperCase()}
          </p>
          <p style={{ margin: "2px 0" }}>
            <b>Invoice Date:</b> {formatDate(invoice.invoiceDate)}
          </p>
          <p style={{ margin: "2px 0" }}>
            <b>Status:</b>{" "}
            <span style={{ color: "#15803d", fontWeight: "bold" }}>
              {invoice.status}
            </span>
          </p>
        </div>
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginBottom: "24px",
          fontSize: "14px",
        }}
      >
        <div>
          <p style={{ margin: "0 0 6px 0", fontWeight: "bold" }}>Bill To</p>
          <p style={{ margin: "2px 0" }}>{invoice.memberId?.fullName}</p>
          <p style={{ margin: "2px 0", color: "#555" }}>
            Phone: {invoice.memberId?.phone || "-"}
          </p>
        </div>

        <div style={{ textAlign: "right", color: "#555" }}>
          <p style={{ margin: "2px 0" }}>
            <b>Plan:</b> {invoice.planType}
          </p>
          <p style={{ margin: "2px 0" }}>
            <b>Plan Period:</b>{" "}
            {formatDate(invoice.periodStart)} –{" "}
            {formatDate(invoice.periodEnd)}
          </p>
        </div>
      </div>

      <div
        style={{
          marginBottom: "20px",
          padding: "12px",
          border: "1px solid #e5e7eb",
          backgroundColor: "#f9fafb",
          fontSize: "13px",
        }}
      >
        <p style={{ margin: "4px 0" }}>
          <b>Batch Name:</b> {invoice.batchId?.batchName}
        </p>
        <p style={{ margin: "4px 0" }}>
          <b>Batch Days:</b> {batchDays}
        </p>
        <p style={{ margin: "4px 0" }}>
          <b>Batch Timing:</b>{" "}
          {invoice.batchId?.startTime} – {invoice.batchId?.endTime}
        </p>
      </div>

<table
  width="100%"
  cellPadding="0"
  cellSpacing="0"
  style={{
    borderCollapse: "collapse",
    fontSize: "14px",
    marginBottom: "20px",
  }}
>
  <thead>
    <tr style={{ backgroundColor: "#f3f4f6" }}>
      <th
        align="left"
        style={{
          border: "1px solid #d1d5db",
          padding: "12px 14px",  
        }}
      >
        Description
      </th>
      <th
        align="right"
        style={{
          border: "1px solid #d1d5db",
          padding: "12px 20px",   
        }}
      >
        Amount (₹)
      </th>
    </tr>
  </thead>

  <tbody>
    <tr>
      <td
        style={{
          border: "1px solid #d1d5db",
          padding: "12px 14px",   // ✅ CELL PADDING
        }}
      >
        Yoga Classes – {invoice.planType}
      </td>

      <td
        align="right"
        style={{
          border: "1px solid #d1d5db",
          padding: "12px 20px",   // ✅ ALIGN WITH HEADER
          fontWeight: "bold",
        }}
      >
        ₹{invoice.amount}
      </td>
    </tr>
  </tbody>
</table>


      {/* ================= TOTAL ================= */}
      <div style={{ textAlign: "right", marginBottom: "6px" }}>
        <b style={{ fontSize: "16px" }}>Total: ₹{invoice.amount}</b>
      </div>
      <p style={{ textAlign: "right", fontSize: "12px", color: "#555" }}>
        ({amountInWords(invoice.amount)})
      </p>

      {/* ================= PAYMENT INFO ================= */}
      <div
        style={{
          marginTop: "24px",
          padding: "12px",
          backgroundColor: "#f9fafb",
          border: "1px solid #e5e7eb",
          fontSize: "13px",
        }}
      >
        <p style={{ margin: "4px 0" }}>
          <b>Payment Method:</b>{" "}
          {invoice.paymentLink ? "Online" : "Cash"}
        </p>
        <p style={{ margin: "4px 0" }}>
          <b>Paid On:</b> {formatDate(invoice.updatedAt)}
        </p>
      </div>

      {/* ================= NOTES ================= */}
      {invoice.notes && (
        <div
          style={{
            marginTop: "16px",
            fontSize: "13px",
            padding: "10px",
            border: "1px dashed #d1d5db",
          }}
        >
          <b>Notes:</b> {invoice.notes}
        </div>
      )}

      {/* ================= FOOTER ================= */}
      <div
        style={{
          marginTop: "40px",
          borderTop: "1px dashed #d1d5db",
          paddingTop: "12px",
          textAlign: "center",
          fontSize: "11px",
          color: "#555",
        }}
      >
        <p style={{ margin: 0 }}>
          Thank you for choosing <b>Yogshala</b> 🙏
        </p>
        <p style={{ margin: 0 }}>
          This is a system-generated invoice. No signature required.
        </p>
      </div>
    </div>
  );
};

export default InvoiceTemplate;
