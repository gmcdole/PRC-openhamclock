// PRC fork: upstream's "Install OpenHamClock" popup is switched off on the Patriot Radio Club clock.
// installPrompt.js still calls preventDefault(), so the browser shows no prompt of its own either.
export default function PwaInstallBanner() {
  return null; // PRC: no install popup
}
