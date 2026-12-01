import { useCallback, useState, type CSSProperties, type FormEvent } from "react";
import { verifyTicketToken } from "./api";
import { QrScanner } from "./QrScanner";
import type { VerifyTicketResponse } from "./types";

function formatSeat(seat?: VerifyTicketResponse["seat"]): string {
  if (!seat || (!seat.row && !seat.number && !seat.sector)) {
    return "Без прив'язки до конкретного місця";
  }
  const parts: string[] = [];
  if (seat.sector) parts.push(`Сектор ${seat.sector}`);
  if (seat.row) parts.push(`Ряд ${seat.row}`);
  if (seat.number) parts.push(`Місце ${seat.number}`);
  if (seat.category) parts.push(`(${seat.category})`);
  return parts.join(", ");
}

export function App() {
  const [accessToken, setAccessToken] = useState<string>(
    () => localStorage.getItem("scanner_jwt") || ""
  );
  const [cameraActive, setCameraActive] = useState<boolean>(true);
  const [manualToken, setManualToken] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [result, setResult] = useState<VerifyTicketResponse | null>(null);

  const handleTokenChange = (value: string) => {
    setAccessToken(value);
    localStorage.setItem("scanner_jwt", value);
  };

  const handleVerify = useCallback(
    async (rawToken: string) => {
      const token = rawToken.trim();
      if (!token || loading) return;

      if (!accessToken.trim()) {
        setResult({
          status: "INVALID",
          message: "Спочатку вставте JWT-токен контролера.",
        });
        return;
      }

      setLoading(true);
      setCameraActive(false);
      try {
        const res = await verifyTicketToken(token, accessToken.trim());
        setResult(res);
      } catch {
        setResult({
          status: "INVALID",
          message: "Немає зв'язку з сервером Eventify.",
        });
      } finally {
        setLoading(false);
      }
    },
    [accessToken, loading]
  );

  const handleManualSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    void handleVerify(manualToken);
  };

  const resetForNextScan = () => {
    setResult(null);
    setManualToken("");
    setCameraActive(true);
  };

  const bannerStyle: CSSProperties =
    result?.status === "VALID"
      ? { background: "#14532d", borderColor: "#22c55e", color: "#dcfce7" }
      : { background: "#7f1d1d", borderColor: "#ef4444", color: "#fee2e2" };

  return (
    <main
      style={{
        fontFamily: "system-ui, sans-serif",
        maxWidth: 480,
        margin: "0 auto",
        padding: 16,
      }}
    >
      <h2>Eventify QR Сканер</h2>

      <label
        htmlFor="controller-jwt"
        style={{ display: "block", fontSize: 13, marginBottom: 6 }}
      >
        JWT-токен контролера:
      </label>
      <input
        id="controller-jwt"
        type="password"
        placeholder="Вставте Bearer / access токен"
        value={accessToken}
        onChange={(e) => handleTokenChange(e.target.value)}
        style={{
          width: "100%",
          padding: 8,
          marginBottom: 14,
          boxSizing: "border-box",
        }}
      />

      {!result ? (
        <>
          <QrScanner active={cameraActive} onScan={handleVerify} />

          <form
            onSubmit={handleManualSubmit}
            style={{ display: "flex", gap: 8, marginTop: 14 }}
          >
            <input
              type="text"
              placeholder="Або введіть токен вручну"
              value={manualToken}
              onChange={(e) => setManualToken(e.target.value)}
              style={{ flex: 1, padding: 8 }}
            />
            <button
              type="submit"
              disabled={loading}
              style={{ padding: "8px 14px" }}
            >
              {loading ? "Перевірка..." : "Перевірити"}
            </button>
          </form>
        </>
      ) : (
        <section
          style={{
            border: "2px solid",
            borderRadius: 12,
            padding: 16,
            marginTop: 12,
            ...bannerStyle,
          }}
        >
          <h3 style={{ marginTop: 0 }}>
            {result.status === "VALID"
              ? "✅ КВИТОК ДІЙСНИЙ — ПРОХІД ДОЗВОЛЕНО"
              : result.status === "ALREADY_USED"
              ? "⛔ КВИТОК УЖЕ ВИКОРИСТАНО"
              : "❌ НЕДІЙСНИЙ КВИТОК"}
          </h3>
          {result.event_title && (
            <p>
              <strong>Подія:</strong> {result.event_title}
            </p>
          )}
          <p>
            <strong>Місце:</strong> {formatSeat(result.seat)}
          </p>
          {result.message && (
            <p>
              <strong>Деталі:</strong> {result.message}
            </p>
          )}
          {result.used_at && (
            <p>
              <strong>Час погашення:</strong> {result.used_at}
            </p>
          )}
          <button
            type="button"
            onClick={resetForNextScan}
            style={{ width: "100%", padding: 12, marginTop: 10, fontWeight: 700 }}
          >
            Сканувати наступний квиток
          </button>
        </section>
      )}
    </main>
  );
}

export default App;