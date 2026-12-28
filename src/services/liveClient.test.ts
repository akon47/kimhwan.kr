import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { LiveClient } from './liveClient';

class FakeSocket extends EventTarget {
  static readonly OPEN = 1;
  static all: FakeSocket[] = [];
  readyState = 1;
  sent: string[] = [];

  constructor() {
    super();
    FakeSocket.all.push(this);
  }

  send(text: string) {
    this.sent.push(text);
  }

  /** Like a dead connection: the close event does not come. */
  close() {
    this.readyState = 2;
  }

  say(type: string) {
    this.dispatchEvent(Object.assign(new Event('message'), { data: JSON.stringify({ type, payload: {} }) }));
  }
}

describe('LiveClient', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    FakeSocket.all = [];
    vi.stubGlobal('WebSocket', FakeSocket);
    vi.stubGlobal('window', globalThis);
    vi.stubGlobal('location', { protocol: 'https:', host: 'example.test' });
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  function connect() {
    const client = new LiveClient();
    const status: boolean[] = [];
    client.onStatus((connected) => status.push(connected));
    client.start();
    const socket = FakeSocket.all[0] as FakeSocket;
    socket.dispatchEvent(new Event('open'));
    return { socket, status };
  }

  it('opens a new connection when two pings stay unanswered', () => {
    const { socket, status } = connect();
    vi.advanceTimersByTime(50_000);
    expect(socket.sent).toHaveLength(2);
    expect(status).toEqual([true]);

    vi.advanceTimersByTime(27_000);
    expect(status).toEqual([true, false]);
    expect(FakeSocket.all).toHaveLength(2);

    // the old connection's close event, arriving late, changes nothing
    socket.dispatchEvent(new Event('close'));
    vi.advanceTimersByTime(5_000);
    expect(status).toEqual([true, false]);
    expect(FakeSocket.all).toHaveLength(2);
  });

  it('keeps a connection that answers', () => {
    const { socket, status } = connect();
    for (let i = 0; i < 10; i++) {
      vi.advanceTimersByTime(25_000);
      socket.say('PONG');
    }
    expect(status).toEqual([true]);
    expect(FakeSocket.all).toHaveLength(1);
  });
});
