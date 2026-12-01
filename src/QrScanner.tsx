import { useEffect, useRef } from "react";
import { Html5Qrcode } from "html5-qrcode";

interface QrScannerProps {
  active: boolean;
  onScan: (decodedText: string) => void;
}

export function QrScanner({ active, onScan }: QrScannerProps) {
  const scannerRef = useRef<Html5Qrcode | null>(null);
  const onScanRef = useRef(onScan);
  const lastTokenRef = useRef<string>("");
  const lastTimeRef = useRef<number>(0);

  onScanRef.current = onScan;

  useEffect(() => {
    if (!active) return;

    let cancelled = false;
    const elementId = "eventify-qr-reader";
    const container = document.getElementById(elementId);
    if (container) {
      container.innerHTML = "";
    }

    const qr = new Html5Qrcode(elementId);
    scannerRef.current = qr;

    qr.start(
      { facingMode: "environment" },
      { fps: 10, qrbox: { width: 240, height: 240 } },
      (decodedText) => {
        const clean = decodedText.trim();
        const now = Date.now();
        if (clean === lastTokenRef.current && now - lastTimeRef.current < 1500) {
          return;
        }
        lastTokenRef.current = clean;
        lastTimeRef.current = now;
        onScanRef.current(clean);
      },
      () => {}
    )
      .then(() => {
        if (cancelled) {
          return qr
            .stop()
            .then(() => qr.clear())
            .catch(() => {});
        }
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          console.error("Помилка запуску камери:", err);
        }
      });

    return () => {
      cancelled = true;
      scannerRef.current = null;
      const promise = qr.isScanning ? qr.stop() : Promise.resolve();
      promise
        .then(() => qr.clear())
        .catch(() => {});
    };
  }, [active]);

  return (
    <div
      id="eventify-qr-reader"
      style={{ width: "100%", maxWidth: 420, margin: "0 auto" }}
    />
  );
}