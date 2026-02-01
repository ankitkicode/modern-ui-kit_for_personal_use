const InvoiceTemplate2 = () => {
  const data =  {
    _id: "INV000001",
    invoiceDate: new Date(),
    status: "Paid",
    memberId: { fullName: "John Doe", phone: "1234567890" },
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

  const formatDate = (d) => d ? new Date(d).toLocaleDateString("en-IN") : "-";

  return (
    <div style={{
      maxWidth: "800px",
      margin: "20px auto",
      fontFamily: "'Segoe UI', Roboto, Helvetica, sans-serif",
      backgroundColor: "#fff",
      borderRadius: "8px",
      boxShadow: "0 4px 6px -1px rgba(0,0,0,0.1)",
      overflow: "hidden",
      borderLeft: "8px solid #6366f1" // Indigo Accent
    }}>
      {/* Header Section */}
      <div style={{ padding: "40px", backgroundColor: "#f8fafc", display: "flex", justifyContent: "space-between" }}>
        <div>
          <h1 style={{ margin: 0, color: "#1e293b", fontSize: "28px", fontWeight: "800" }}>YOGSHALA</h1>
          <p style={{ color: "#64748b", margin: "4px 0", fontSize: "14px" }}>Yoga & Wellness Studio</p>
        </div>
        <div style={{ textAlign: "right" }}>
          <div style={{ 
            backgroundColor: "#dcfce7", color: "#166534", 
            padding: "4px 12px", borderRadius: "20px", 
            fontSize: "12px", fontWeight: "bold", display: "inline-block" 
          }}>
            {data.status.toUpperCase()}
          </div>
          <p style={{ marginTop: "10px", fontSize: "14px", color: "#1e293b" }}>
            <b>#{data._id.slice(-6).toUpperCase()}</b>
          </p>
        </div>
      </div>

      <div style={{ padding: "40px" }}>
        {/* Info Grid */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "40px", marginBottom: "40px" }}>
          <div>
            <h4 style={{ color: "#64748b", fontSize: "12px", textTransform: "uppercase", marginBottom: "8px" }}>Billed To</h4>
            <p style={{ margin: 0, fontWeight: "bold", fontSize: "16px" }}>{data.memberId?.fullName}</p>
            <p style={{ margin: "4px 0", color: "#475569" }}>{data.memberId?.phone}</p>
          </div>
          <div style={{ textAlign: "right" }}>
            <h4 style={{ color: "#64748b", fontSize: "12px", textTransform: "uppercase", marginBottom: "8px" }}>Details</h4>
            <p style={{ margin: 0 }}><b>Date:</b> {formatDate(data.invoiceDate)}</p>
            <p style={{ margin: "4px 0" }}><b>Batch:</b> {data.batchId?.batchName}</p>
          </div>
        </div>

        {/* Table */}
        <table width="100%" style={{ borderCollapse: "collapse", marginBottom: "30px" }}>
          <thead>
            <tr style={{ borderBottom: "2px solid #e2e8f0" }}>
              <th align="left" style={{ padding: "12px 0", color: "#64748b", fontSize: "13px" }}>DESCRIPTION</th>
              <th align="center" style={{ padding: "12px 0", color: "#64748b", fontSize: "13px" }}>PERIOD</th>
              <th align="right" style={{ padding: "12px 0", color: "#64748b", fontSize: "13px" }}>TOTAL</th>
            </tr>
          </thead>
          <tbody>
            <tr style={{ borderBottom: "1px solid #f1f5f9" }}>
              <td style={{ padding: "20px 0" }}>
                <div style={{ fontWeight: "bold", color: "#1e293b" }}>{data.planType} Plan</div>
                <div style={{ fontSize: "12px", color: "#64748b" }}>{data.batchId?.startTime} - {data.batchId?.endTime}</div>
              </td>
              <td align="center" style={{ fontSize: "14px", color: "#475569" }}>
                {formatDate(data.periodStart)} - {formatDate(data.periodEnd)}
              </td>
              <td align="right" style={{ fontWeight: "bold", color: "#1e293b" }}>₹{data.amount}</td>
            </tr>
          </tbody>
        </table>

        {/* Total & Summary */}
        <div style={{ display: "flex", justifyContent: "flex-end", marginTop: "20px" }}>
          <div style={{ width: "250px", backgroundColor: "#f8fafc", padding: "20px", borderRadius: "8px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "10px" }}>
              <span>Subtotal</span>
              <span>₹{data.amount}</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", fontWeight: "bold", fontSize: "18px", borderTop: "1px solid #e2e8f0", paddingTop: "10px" }}>
              <span>Total</span>
              <span style={{ color: "#6366f1" }}>₹{data.amount}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InvoiceTemplate2;