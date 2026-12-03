import * as fs from "node:fs";
import * as path from "node:path";

const CHAR_LIMIT = 140;

// A tiny builder: opener sets the horoscope frame, the twist names the
// week's specific pain, the closer lands it in horoscope voice.
class HoroscopeWriter {
  private outDir: string;

  constructor(outDir = "/output") {
    this.outDir = outDir;
  }

  render(): string {
    const opener = "Next week your wallet meets a stranger:";
    const twist = "a $0.37 airdrop that costs $14 in gas to claim.";
    const closer = "Destiny is expensive.";
    return [opener, twist, closer].join(" ");
  }

  write(): void {
    const line = this.render();
    const words = line.split(/\s+/).filter((w) => w.length > 0).length;
    if (line.length < 1 || line.length > CHAR_LIMIT) {
      throw new Error(`horoscope is ${line.length} chars, gate is 1-${CHAR_LIMIT}`);
    }
    if (words > 20) {
      throw new Error(`horoscope is ${words} words, cap is 20`);
    }
    fs.mkdirSync(this.outDir, { recursive: true });
    fs.writeFileSync(path.join(this.outDir, "entry.txt"), line, {
      encoding: "utf8",
      mode: 0o644,
    });
  }
}

const writer = new HoroscopeWriter();
writer.write();
console.log("horoscope written:", writer.render());
