import React, { useState } from "react";
// handleLogin naam ka function recive kar rha hai
const Login = ({ handleLogin }) => {

  /* =====================================================
      EMAIL STATE
     ===================================================== */
  // 🔹 Email store karega
  /* ===================================================== */

  const [email, setEmail] = useState("")



  /* =====================================================
      PASSWORD STATE
     ===================================================== */
  // 🔹 Password store karega
  /* ===================================================== */

  const [password, setPassword] = useState("")



  /* =====================================================
     FORM SUBMIT FUNCTION
     ===================================================== */
  // 🔹 Sirf button click par chalega
  /* ===================================================== */

  const handleSubmit = (e) => {


    /* =====================================================
        PAGE RELOAD ROKNA
       ===================================================== */

    e.preventDefault()



    /* =====================================================
        CHECK KARNE KE LIYE CONSOLE
       ===================================================== */




    /* =====================================================
       🔥 PARENT COMPONENT KO DATA BHEJNA
       ===================================================== */
    // 🔹 App.jsx ke handleLogin function ko call kiya
    /* ===================================================== */

    handleLogin(email, password)

  }



  return (

    <div style={{
      display: "flex",
      minHeight: "100vh",
      backgroundColor: "#0f172a",
      alignItems: "center",
      justifyContent: "center",
      fontFamily: "sans-serif"
    }}>

      {/* =====================================================
          LEFT PANEL
         ===================================================== */}

      <div style={{
        width: "380px",
        background: "linear-gradient(145deg, #185FA5, #0C447C, #042C53)",
        borderRadius: "16px 0 0 16px",
        padding: "48px 36px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        minHeight: "520px",
        position: "relative",
        overflow: "hidden"
      }}>

        {/* Brand */}
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <div style={{
            width: "40px", height: "40px",
            background: "rgba(255,255,255,0.15)",
            borderRadius: "10px",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: "20px"
          }}>🏢</div>
          <div>
            <div style={{ color: "#fff", fontWeight: "500", fontSize: "17px" }}>EMS Portal</div>
            <div style={{ color: "rgba(255,255,255,0.45)", fontSize: "11px", letterSpacing: "1px" }}>EMPLOYEE MANAGEMENT</div>
          </div>
        </div>

        {/* Hero Text */}
        <div>
          <div style={{
            display: "inline-flex", alignItems: "center", gap: "6px",
            background: "rgba(255,255,255,0.1)",
            color: "rgba(255,255,255,0.7)",
            fontSize: "11px", padding: "4px 10px",
            borderRadius: "20px", marginBottom: "16px",
            border: "0.5px solid rgba(255,255,255,0.15)"
          }}>✅ Secure & Trusted</div>
          <h2 style={{ color: "#fff", fontSize: "26px", fontWeight: "500", lineHeight: "1.4", marginBottom: "12px" }}>
            Manage your<br />team smarter,<br />faster.
          </h2>
          <p style={{ color: "rgba(255,255,255,0.5)", fontSize: "13px", lineHeight: "1.7" }}>
            Attendance, payroll, leaves — everything in one dashboard.
          </p>
        </div>

        {/* Stats */}
        <div style={{ display: "flex", gap: "24px" }}>
          {[["2.4k+", "Employees"], ["98%", "Uptime"], ["150+", "Departments"]].map(([num, label]) => (
            <div key={label}>
              <div style={{ color: "#fff", fontSize: "20px", fontWeight: "500" }}>{num}</div>
              <div style={{ color: "rgba(255,255,255,0.45)", fontSize: "11px", marginTop: "2px" }}>{label}</div>
            </div>
          ))}
        </div>

      </div>


      {/* =====================================================
           FORM — RIGHT PANEL
         ===================================================== */}

      <div style={{
        width: "380px",
        background: "#1e293b",
        borderRadius: "0 16px 16px 0",
        padding: "48px 36px",
        minHeight: "520px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center"
      }}>

        <h2 style={{ color: "#fff", fontSize: "22px", fontWeight: "500", marginBottom: "6px" }}>Welcome back 👋</h2>
        <p style={{ color: "#94a3b8", fontSize: "13px", marginBottom: "28px" }}>Sign in to your EMS dashboard</p>


        <form onSubmit={handleSubmit}>


          {/* =====================================================
               EMAIL INPUT
             ===================================================== */}

          <div style={{ marginBottom: "16px" }}>
            <label style={{ display: "block", color: "#94a3b8", fontSize: "11px", letterSpacing: "0.5px", textTransform: "uppercase", marginBottom: "6px" }}>
              Email Address
            </label>
            <input

              type="email"

              placeholder="Enter Email"


              /* =====================================================
                 STATE SE CONNECT
                 ===================================================== */

              value={email}


              /* =====================================================
                 USER TYPE KAREGA TAB CHALEGA
                 ===================================================== */

              onChange={(e) => {
                setEmail(e.target.value)
              }}

              style={{
                width: "100%",
                padding: "10px 14px",
                backgroundColor: "#0f172a",
                color: "white",
                border: "0.5px solid #334155",
                borderRadius: "8px",
                fontSize: "14px",
                outline: "none"
              }}
            />
          </div>


          {/* =====================================================
               PASSWORD INPUT
             ===================================================== */}

          <div style={{ marginBottom: "8px" }}>
            <label style={{ display: "block", color: "#94a3b8", fontSize: "11px", letterSpacing: "0.5px", textTransform: "uppercase", marginBottom: "6px" }}>
              Password
            </label>
            <input

              type="password"

              placeholder="Enter Password"

              value={password}

              onChange={(e) => {
                setPassword(e.target.value)
              }}

              style={{
                width: "100%",
                padding: "10px 14px",
                backgroundColor: "#0f172a",
                color: "white",
                border: "0.5px solid #334155",
                borderRadius: "8px",
                fontSize: "14px",
                outline: "none"
              }}
            />
          </div>

          <div style={{ textAlign: "right", marginBottom: "20px" }}>
            <a href="#" style={{ color: "#378ADD", fontSize: "12px", textDecoration: "none" }}>Forgot password?</a>
          </div>


          {/* =====================================================
               LOGIN BUTTON
             ===================================================== */}

          <button

            type="submit"

            style={{
              width: "100%",
              padding: "11px",
              backgroundColor: "#185FA5",
              border: "none",
              borderRadius: "8px",
              color: "#fff",
              fontSize: "14px",
              fontWeight: "500",
              cursor: "pointer"
            }}

            className="rounded-2xl"
          >
            Sign in to EMS
          </button>

        </form>

        <p style={{ textAlign: "center", color: "#475569", fontSize: "11px", marginTop: "24px" }}>
          Need help? Contact your HR department.
        </p>

      </div>

    </div>
  )
}

export default Login