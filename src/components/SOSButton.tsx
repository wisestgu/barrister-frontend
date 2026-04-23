import { useState } from "react";
import { Siren, MapPin, Phone, X, AlertTriangle } from "lucide-react";
import { HOTLINES } from "@/lib/rights";
import { toast } from "sonner";

export const SOSButton = () => {
  const [open, setOpen] = useState(false);
  const [coords, setCoords] = useState<{ lat: number; lng: number } | null>(null);

  const getLocation = () => {
    if (!navigator.geolocation) {
      toast.error("Location not available on this device.");
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setCoords({ lat: pos.coords.latitude, lng: pos.coords.longitude });
        toast.success("Location captured. Share with trusted contact below.");
      },
      () => toast.error("Permission denied. Enable location in browser settings."),
      { enableHighAccuracy: true, timeout: 8000 },
    );
  };

  const shareText = coords
    ? `EMERGENCY — I need help. My location: https://maps.google.com/?q=${coords.lat},${coords.lng}`
    : "EMERGENCY — I need help. (Location not yet captured)";

  const share = async () => {
    if (navigator.share) {
      try {
        await navigator.share({ title: "Emergency", text: shareText });
      } catch {
        // user cancelled
      }
    } else {
      await navigator.clipboard.writeText(shareText);
      toast.success("Message copied. Paste to a trusted contact.");
    }
  };

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className={`fixed bottom-5 right-5 z-40 size-14 rounded-full bg-destructive text-destructive-foreground shadow-elevated flex items-center justify-center hover:scale-105 active:scale-95 transition-transform ${open ? "animate-pulse" : ""}`}
        aria-label="Emergency SOS"
      >
        <Siren className="size-6" />
      </button>

      {open && (
        <div
          className="fixed inset-0 z-50 bg-foreground/70 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4 animate-fade-in"
          onClick={() => setOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-card w-full sm:max-w-md rounded-t-3xl sm:rounded-3xl shadow-elevated overflow-hidden animate-scale-in"
          >
            <div className="bg-destructive text-destructive-foreground px-5 py-4 flex items-center justify-between">
              <div className="flex items-center gap-2 font-extrabold">
                <AlertTriangle className="size-5" /> Emergency Mode
              </div>
              <button onClick={() => setOpen(false)} aria-label="Close" className="opacity-80 hover:opacity-100">
                <X className="size-5" />
              </button>
            </div>

            <div className="p-5 space-y-4 max-h-[70vh] overflow-y-auto">
              <button
                onClick={getLocation}
                className="w-full flex items-center justify-between gap-3 p-4 rounded-2xl border-2 border-dashed border-primary/30 hover:border-primary hover:bg-primary/5 transition-colors"
              >
                <div className="flex items-center gap-3 text-left">
                  <MapPin className="size-5 text-primary" />
                  <div>
                    <div className="font-bold text-sm">Capture my location</div>
                    <div className="text-xs text-muted-foreground">
                      {coords ? `${coords.lat.toFixed(4)}, ${coords.lng.toFixed(4)}` : "Tap to get GPS coordinates"}
                    </div>
                  </div>
                </div>
              </button>

              {coords && (
                <button
                  onClick={share}
                  className="w-full bg-gradient-accent text-accent-foreground font-bold py-3 rounded-2xl hover:opacity-90"
                >
                  Share location with trusted contact
                </button>
              )}

              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-2 px-1">
                  Hotlines
                </div>
                <div className="space-y-2">
                  {HOTLINES.map((h) => (
                    <a
                      key={h.number}
                      href={`tel:${h.number.replace(/[^+\d]/g, "")}`}
                      className="flex items-center gap-3 p-3 rounded-xl bg-secondary hover:bg-primary hover:text-primary-foreground transition-colors group"
                    >
                      <div className="size-10 rounded-full bg-primary/10 group-hover:bg-primary-foreground/20 flex items-center justify-center">
                        <Phone className="size-4 text-primary group-hover:text-primary-foreground" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="font-bold text-sm truncate">{h.name}</div>
                        <div className="text-xs opacity-70 truncate">{h.desc}</div>
                      </div>
                      <div className="font-mono font-bold text-sm">{h.number}</div>
                    </a>
                  ))}
                </div>
              </div>

              <p className="text-xs text-muted-foreground text-center pt-2">
                If you are in immediate danger, call <strong>112</strong> first.
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
