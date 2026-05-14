export interface LyricLine {
  time: number;
  text: string;
}

export interface LyricParserStrategy {
  parse(rawLyrics: string): LyricLine[];
}

export class LrcParserStrategy implements LyricParserStrategy {
  parse(rawLyrics: string): LyricLine[] {
    const lines = rawLyrics.split("\n");
    const parsedLines: LyricLine[] = [];

    const timeRegex = /\[(\d{2}):(\d{2})\.(\d{2,3})\]/;

    lines.forEach((line) => {
      const match = timeRegex.exec(line);
      if (match) {
        const minutes = parseInt(match[1], 10);
        const seconds = parseInt(match[2], 10);
        const milliseconds = parseInt(match[3], 10);

        const timeInSeconds =
          minutes * 60 +
          seconds +
          milliseconds / (match[3].length === 3 ? 1000 : 100);
        const text = line.replace(timeRegex, "").trim();

        if (text) {
          parsedLines.push({ time: timeInSeconds, text });
        }
      }
    });

    return parsedLines;
  }
}

export class PlainTextParserStrategy implements LyricParserStrategy {
  parse(rawLyrics: string): LyricLine[] {
    return rawLyrics
      .split("\n")
      .map((line) => ({ time: 0, text: line.trim() }))
      .filter((l) => l.text);
  }
}

export class LyricProcessor {
  private strategy: LyricParserStrategy;

  constructor() {
    this.strategy = new PlainTextParserStrategy();
  }

  public process(rawLyrics: string): LyricLine[] {
    if (!rawLyrics) return [];

    if (rawLyrics.includes("[00:") || rawLyrics.includes("[01:")) {
      this.strategy = new LrcParserStrategy();
    } else {
      this.strategy = new PlainTextParserStrategy();
    }

    return this.strategy.parse(rawLyrics);
  }
}

export const lyricProcessor = new LyricProcessor();
