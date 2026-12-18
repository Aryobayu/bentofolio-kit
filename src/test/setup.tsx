import "@testing-library/jest-dom";
import { vi } from "vitest";

vi.mock("framer-motion", async () => {
  const actual = await vi.importActual("framer-motion");
  return {
    ...actual,
    motion: {
      div: ({ children, ...props }: any) => <div {...props}>{children}</div>,
      span: ({ children, ...props }: any) => <span {...props}>{children}</span>,
      button: ({ children, ...props }: any) => <button {...props}>{children}</button>,
      article: ({ children, ...props }: any) => <article {...props}>{children}</article>,
      svg: ({ children, ...props }: any) => <svg {...props}>{children}</svg>,
      path: ({ children, ...props }: any) => <path {...props}>{children}</path>,
      circle: ({ children, ...props }: any) => <circle {...props}>{children}</circle>,
    },
    AnimatePresence: ({ children }: any) => <>{children}</>,
    useScroll: () => ({ scrollYProgress: { current: 0 } }),
    useTransform: () => 0,
    MotionConfig: ({ children }: any) => <>{children}</>,
    HTMLMotionProps: {},
    SVGProps: {},
  };
});

Object.defineProperty(window, "matchMedia", {
  writable: true,
  value: vi.fn().mockImplementation((query) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: vi.fn(),
    removeListener: vi.fn(),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
  })),
});

const localStorageMock = {
  getItem: vi.fn(() => null),
  setItem: vi.fn(),
  removeItem: vi.fn(),
  clear: vi.fn(),
};

Object.defineProperty(window, "localStorage", {
  writable: true,
  value: localStorageMock,
});

// Also mock global localStorage
Object.defineProperty(globalThis, "localStorage", {
  writable: true,
  value: localStorageMock,
});

Object.defineProperty(navigator, "clipboard", {
  writable: true,
  value: {
    writeText: vi.fn(() => Promise.resolve()),
    readText: vi.fn(() => Promise.resolve("")),
  },
});

// Mock document.execCommand for clipboard fallback
document.execCommand = vi.fn(() => true);

HTMLDialogElement.prototype.showModal = vi.fn();
HTMLDialogElement.prototype.close = vi.fn();