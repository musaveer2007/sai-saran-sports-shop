import React from "react";
import logoImg from "../assets/logo_trimmed.png";

export function Footer() {
  const cols = {
    Shop: ["Home", "Products", "Custom Printing", "About", "Contact"],
    Sports: ["Football", "Cricket", "Volleyball", "Basketball", "Athletics"],
    Services: ["Jersey Printing", "Team Orders", "Bulk Supply", "Equipment", "Repairs"],
  };

  return (
    <footer style={{ position: "relative", zIndex: 30, background: "var(--ink2)", borderTop: "1px solid rgba(255,255,255,.06)", paddingTop: 58 }}>
      <div className="cont">
        <div className="gf" style={{ marginBottom: 48 }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 11, marginBottom: 20 }}>
              <img 
                src={logoImg}
                alt="Sai Saran Sports" 
                style={{ height: 36, width: 'auto', objectFit: 'contain' }} 
              />
              <div>
                <div style={{ fontFamily: "var(--play)", fontSize: 17, color: "#fff", letterSpacing: ".05em" }}>
                  Sai Saran Sports Wear
                </div>
                <div
                  style={{
                    fontFamily: "var(--dm)",
                    fontSize: 9,
                    color: "rgba(255,255,255,.28)",
                    letterSpacing: ".12em",
                    textTransform: "uppercase",
                  }}
                >
                  Est. 2015 · Ponneri, Tamil Nadu
                </div>
              </div>
            </div>
            <p
              style={{
                fontFamily: "var(--dm)",
                fontSize: 13,
                color: "rgba(255,255,255,.38)",
                lineHeight: 1.85,
                maxWidth: 260,
                marginBottom: 24,
              }}
            >
              Premium sports equipment and custom jersey printing — trusted by 150+ teams since 2010.
            </p>

          </div>
          {Object.entries(cols).map(([h, items]) => (
            <div key={h}>
              <div
                style={{
                  fontFamily: "var(--dm)",
                  fontSize: 10,
                  fontWeight: 500,
                  letterSpacing: ".14em",
                  textTransform: "uppercase",
                  color: "rgba(255,255,255,.22)",
                  marginBottom: 18,
                }}
              >
                {h}
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {items.map((item) => (
                  <a
                    key={item}
                    href="#"
                    style={{
                      fontFamily: "var(--dm)",
                      fontSize: 13,
                      color: "rgba(255,255,255,.38)",
                      textDecoration: "none",
                      transition: "color .18s",
                    }}
                    onMouseEnter={(e) => (e.target.style.color = "#fff")}
                    onMouseLeave={(e) => (e.target.style.color = "rgba(255,255,255,.38)")}
                  >
                    {item}
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div style={{ height: 1, background: "rgba(255,255,255,.07)", marginBottom: 22 }} />
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            paddingBottom: 26,
            flexWrap: "wrap",
            gap: 10,
          }}
        >
          <span style={{ fontFamily: "var(--dm)", fontSize: 12, color: "rgba(255,255,255,.22)" }}>
            © 2024 Sai Saran Sports Wear. All rights reserved.
          </span>
          <div style={{ display: "flex", gap: 24 }}>
            {["Privacy", "Terms", "Returns"].map((t) => (
              <a
                key={t}
                href="#"
                style={{
                  fontFamily: "var(--dm)",
                  fontSize: 12,
                  color: "rgba(255,255,255,.22)",
                  textDecoration: "none",
                  transition: "color .18s",
                }}
                onMouseEnter={(e) => (e.target.style.color = "rgba(255,255,255,.6)")}
                onMouseLeave={(e) => (e.target.style.color = "rgba(255,255,255,.22)")}
              >
                {t}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
