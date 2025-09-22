// Mock the native module
jest.mock(
  '../NativeVpnProxyDetect',
  () => require('../../__mocks__/NativeVpnProxyDetect').default
);

import { detectVPN, detectProxy } from '../index';

describe('VpnProxyDetect', () => {
  it('should export detectVPN function', () => {
    expect(typeof detectVPN).toBe('function');
  });

  it('should export detectProxy function', () => {
    expect(typeof detectProxy).toBe('function');
  });

  it('should detect VPN status', async () => {
    const result = await detectVPN();
    expect(typeof result).toBe('boolean');
  });

  it('should detect proxy status', async () => {
    const result = await detectProxy();
    expect(typeof result).toBe('boolean');
  });
});
