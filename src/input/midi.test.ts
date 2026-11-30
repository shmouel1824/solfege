import { parseMidiMessage } from './midi';
it('note-on', () => expect(parseMidiMessage(new Uint8Array([0x90, 60, 100]))).toEqual({ type: 'on', note: 60, velocity: 100 }));
it('note-on sur tout canal', () => expect(parseMidiMessage(new Uint8Array([0x93, 60, 100]))?.type).toBe('on'));
it('note-on de vélocité 0 = relâchée', () => expect(parseMidiMessage(new Uint8Array([0x90, 60, 0]))).toEqual({ type: 'off', note: 60, velocity: 0 }));
it('note-off', () => expect(parseMidiMessage(new Uint8Array([0x80, 60, 64]))?.type).toBe('off'));
it('ignore la pédale', () => expect(parseMidiMessage(new Uint8Array([0xb0, 64, 127]))).toBeNull());
it('ignore un message tronqué', () => expect(parseMidiMessage(new Uint8Array([0x90]))).toBeNull());
