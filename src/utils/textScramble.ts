export class TextScramble {
  private el: HTMLElement;
  private chars = '!<>-_\\/[]{}—=+*^?#________';
  private updateFrame: number = 0;
  private queue: Array<{
    from: string;
    to: string;
    start: number;
    end: number;
    char?: string;
  }> = [];
  private resolvePromise!: (value: void | PromiseLike<void>) => void;

  constructor(el: HTMLElement) {
    this.el = el;
  }

  public setText(newText: string): Promise<void> {
    const oldText = this.el.innerText;
    const length = Math.max(oldText.length, newText.length);
    const promise = new Promise<void>((resolve) => {
      this.resolvePromise = resolve;
    });

    this.queue = [];
    for (let i = 0; i < length; i++) {
      const from = oldText[i] || '';
      const to = newText[i] || '';
      const start = Math.floor(Math.random() * 40);
      const end = start + Math.floor(Math.random() * 40);
      this.queue.push({ from, to, start, end });
    }

    cancelAnimationFrame(this.updateFrame);
    this.updateFrame = 0;
    this.update();
    return promise;
  }

  private update = () => {
    let output = '';
    let complete = 0;

    for (let i = 0, n = this.queue.length; i < n; i++) {
      let { from, to, start, end, char } = this.queue[i];
      if (this.updateFrame >= end) {
        complete++;
        output += to;
      } else if (this.updateFrame >= start) {
        if (!char || Math.random() < 0.28) {
          char = this.randomChar();
          this.queue[i].char = char;
        }
        output += `<span class="font-mono-tag" style="opacity: 0.85">${char}</span>`;
      } else {
        output += from;
      }
    }

    this.el.innerHTML = output;

    if (complete === this.queue.length) {
      this.resolvePromise();
    } else {
      this.updateFrame++;
      requestAnimationFrame(this.update);
    }
  };

  private randomChar() {
    return this.chars[Math.floor(Math.random() * this.chars.length)];
  }
}
