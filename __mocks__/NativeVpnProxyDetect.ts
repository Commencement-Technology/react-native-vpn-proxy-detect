export default {
  detectVPN: jest.fn(() => Promise.resolve(false)),
  detectProxy: jest.fn(() => Promise.resolve(false)),
};
