import '@testing-library/jest-dom';

// Mock IntersectionObserver for JSDOM
class MockIntersectionObserver {
  observe = () => null;
  unobserve = () => null;
  disconnect = () => null;
}
window.IntersectionObserver = MockIntersectionObserver as any;

// Mock window.scrollTo
window.scrollTo = (() => null) as any;
